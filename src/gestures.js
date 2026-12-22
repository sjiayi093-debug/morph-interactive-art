import {WristGate} from './wrist.js'
import {Wave} from './wave.js'
import {handForm,HandFormControl} from './handForm.js'
// Coordinates used by consumers are normalized to the mirrored view.
// Screen distances are measured in video-height units, independent of CSS size.
export const defaults = { enter: .32, exit: .45, confirm: 1, grace: 150, jump: .48 }
const distance = (a,b,ratio) => Math.hypot((a.x-b.x)*ratio,a.y-b.y)
const wrap = d => Math.atan2(Math.sin(d),Math.cos(d))

function targetPoint(previous,point,ratio) {
  const next={x:1-point.x,y:point.y,z:point.z}
  return previous && distance(previous,next,ratio)<.0008 ? previous : next
}

// Single-layer One-Euro style adaptive filter + anti-overshoot velocity estimator
// shared by skeleton overlay and 3D interactions (eliminates multi-layer lag).
function filterLandmarks(h,raw,captureTime,ratio,fresh) {
  h.filtered??=Array.from({length:21},()=>({x:0,y:0,z:0}))
  h.vel??=Array.from({length:21},()=>({x:0,y:0}))
  const prevTime=h.sampleTime??captureTime
  const dt=Math.max(8,Math.min(120,captureTime-prevTime))
  for(let i=0;i<21;i++) {
    const r=raw[i],f=h.filtered[i],v=h.vel[i]
    if(fresh || !h.sampleTime) {
      f.x=r.x;f.y=r.y;f.z=r.z
      v.x=0;v.y=0
      continue
    }
    const dx=r.x-f.x,dy=r.y-f.y
    const dtSec=dt/1000
    const speed=Math.hypot(dx*ratio,dy)/dtSec // normalized units per SECOND
    // Low cutoff when still (anti-jitter), aggressive ramp on any real motion (near-zero lag).
    const cutoff=3.5+45*speed
    const tau=1/(2*Math.PI*cutoff)
    const alpha=1/(1+tau/dtSec)
    const nx=f.x+dx*alpha,ny=f.y+dy*alpha,nz=f.z+(r.z-f.z)*alpha
    const ivx=(nx-f.x)/dt,ivy=(ny-f.y)/dt
    // Rapidly damp velocity on direction reversal or near-stop to prevent overshoot.
    const dot=ivx*v.x+ivy*v.y
    if(speed<.18 || dot<0) {
      v.x=ivx*.2
      v.y=ivy*.2
    } else {
      v.x=v.x*.42+ivx*.58
      v.y=v.y*.42+ivy*.58
    }
    f.x=nx;f.y=ny;f.z=nz
  }
  h.sampleTime=captureTime
  return h.filtered
}

function normal(p,side) {
  if (!p || !side) return null
  const a = p[5], b = p[17], w = p[0]
  const ax=a.x-w.x, ay=a.y-w.y, az=a.z-w.z
  const bx=b.x-w.x, by=b.y-w.y, bz=b.z-w.z
  const x=ay*bz-az*by, y=az*bx-ax*bz, z=ax*by-ay*bx
  const length=Math.hypot(x,y,z)
  if (length<1e-8) return null
  const scale=(side==='Right'?1:-1)/length
  return { x:-x*scale, y:y*scale, z:z*scale }
}

// Relaxed two-hand zoom for the heavier worlds: naturally bent palms count, fists and pointing do not.
const easyOpen=(h,min)=>!!h.form&&!h.form.pointing&&!h.form.curled&&h.form.amount>min
// Thumb-to-index distance in the model's metric space. A palm tilted toward the camera can look
// pinched on screen while the fingertips are really far apart.
function touching(h){
  const w=h.world
  if(w?.length!==21)return true
  const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z),palm=d(w[5],w[17])
  return !(palm>1e-6)||d(w[4],w[8])/palm<.75
}
// Two-finger state with hysteresis: two clear samples to enter, about 130 ms of doubt to leave.
function twoFinger(h,now,gap){
  const f=h.form,seen=!!f?.two&&!h.pinched&&gap>.45
  if(seen){h.twoSeen=now;h.twoCount=(h.twoCount||0)+1}
  else{
    h.twoCount=0
    if(h.twoFinger&&(!f||f.curled||f.spread||h.pinched||now-h.twoSeen>130))h.twoFinger=false
  }
  if(h.twoCount>=2)h.twoFinger=true
  // Neither gesture may act while the middle finger is still on its way up or down.
  h.unsure=!h.twoFinger&&(seen||(f?.pointing&&f.middle>.5))
  const p=h.points
  h.pair={x:1-(p[8].x+p[12].x)/2,y:(p[8].y+p[12].y)/2}
}
export class Gestures {
  constructor(emit,options={}) {
    this.emit=(type,data={})=>emit(type,{source:'hand',...data})
    this.config={...defaults,...options}
    this.hands=[]
    this.serial=0
    if(options.expressive){
      this.form=new HandFormControl()
      this.wave=new Wave()
      this.wrist=new WristGate()
      this.handRotation=options.handRotation!==false
      this.intent='IDLE'
    }
  }

  setHandRotation(on) {
    if(!this.form)return
    this.trackball=on==='trackball'
    this.handRotation=!!on
    this.wrist.clear()
  }

  mode(next) {
    if(!this.form)return
    if(next!=='READY' && next!=='ROTATING')this.wrist?.clear()
    if(next!=='ZOOM')this.zoomUntil=0
    if(next===this.intent)return
    this.intent=next
    this.emit('intentChange',{mode:next})
  }

  release(hand) {
    if (hand.pinched) this.emit('pinchEnd',{id:hand.id,point:hand.index,interrupted:true})
    hand.pinched=false
    hand.count=0
  }

  reset(reason='reset') {
    for(const h of this.hands) this.release(h)
    if(this.hands.length) this.emit('trackingLost',{reason,ids:this.hands.map(h=>h.id)})
    this.mode('IDLE')
    this.releasedUntil=0
    this.wave?.clear()
    this.form?.reset()
    this.hands=[]
    this.baseline=null
    this.emit('inputReset',{reason})
  }

  expire(now) {
    if(!this.hands.some(h=>now-h.time>this.config.grace)) return
    const lost=this.hands.filter(h=>now-h.time>this.config.grace)
    for(const h of lost) this.release(h)
    this.hands=this.hands.filter(h=>!lost.includes(h))
    this.baseline=null
    this.mode(this.hands.length?'AIMING':'IDLE')
    this.emit('trackingLost',{ids:lost.map(h=>h.id),remaining:this.hands.length})
    if(!this.hands.length) this.emit('inputReset',{reason:'lost'})
  }

  frame(result,now,width,height,captureTime=now) {
    this.expire(now)
    const ratio=width/height
    // The tracker still expires the IDs normally. Retain only the most recent
    // valid pair's span during a short one-hand dropout, never after expiry.
    const pair=this.intent==='ZOOM'?this.baseline:null
    const candidates=[]
    for(const [i,p] of result.landmarks.entries()) {
      if(p.length!==21 || p.some(q=>!Number.isFinite(q.x+q.y+q.z))) continue
      const span=distance(p[5],p[17],ratio)
      if(span<.012) continue
      const label=result.handedness?.[i]?.[0]
      candidates.push({p,world:result.worldLandmarks?.[i],side:label?.categoryName,
        confidence:label?.score,center:p[9],gap:distance(p[4],p[8],ratio)/span})
    }

    // Associate by position first. The classifier may change its label mid-turn.
    const matches=[]
    for(const hand of this.hands) for(const c of candidates) {
      const d=distance(hand.center,c.center,ratio)
      if(d>=this.config.jump)continue
      const horizon=Math.min(75,now-hand.time)
      const predicted=this.form?Math.hypot((hand.center.x+hand.vx*horizon-c.center.x)*ratio,
        hand.center.y+hand.vy*horizon-c.center.y):d
      matches.push({hand,c,cost:predicted+(hand.side===c.side?0:(this.form ? .012 : .065))})
    }
    matches.sort((a,b)=>a.cost-b.cost)
    // For two hands choose the minimum total cost, even if labels or input order swap.
    if(this.form&&this.hands.length===2&&candidates.length===2){
      let pair,lowest=Infinity
      for(const x of matches)for(const y of matches){
        if(x.c!==y.c&&x.hand!==y.hand&&x.cost+y.cost<lowest){
          lowest=x.cost+y.cost
          pair=[x,y]
        }
      }
      if(pair)matches.splice(0,matches.length,...pair)
    }
    const visible=[]
    for(const {hand,c} of matches) {
      if(c.track || visible.includes(hand)) continue
      c.track=hand
      visible.push(hand)
    }
    for(const c of candidates) {
      if(c.track || this.hands.length>=2) continue
      // A lone far-away detection gets a fresh baseline only after the grace window.
      if(this.hands.length>=candidates.length) continue
      const h={id:++this.serial,side:c.side,trail:[],count:0,pinched:false}
      this.hands.push(h)
      visible.push(h)
      c.track=h
      this.emit('trackingRestored',{id:h.id})
    }
    for(const h of this.hands) if(!visible.includes(h)) {
      h.missing=true
      h.count=0
      this.baseline=null
    }

    const dual=this.hands.length===2
    if(dual)this.form?.reset()
    for(const {track:h,p,world,side,confidence,center,gap} of candidates) {
      if(!h) continue
      const fresh=h.missing || !h.index
      if(fresh) h.trail.length=0
      if(!fresh && distance(h.index,{x:1-p[8].x,y:p[8].y},ratio)>this.config.jump) {
        h.missing=true
        h.count=0
        visible.splice(visible.indexOf(h),1)
        this.baseline=null
        continue
      }
      h.screen??=Array.from({length:21},()=>({x:0,y:0}))
      h.ratio=ratio
      if(fresh)h.snap=true
      const fp=filterLandmarks(h,p,captureTime,ratio,fresh)
      h.index=targetPoint(fresh?null:h.index,fp[8],ratio)
      h.thumb=targetPoint(fresh?null:h.thumb,fp[4],ratio)
      const sample=h.trail.length===32?h.trail.shift():{}
      sample.x=h.index.x
      sample.y=h.index.y
      sample.time=now
      h.trail.push(sample)
      if(this.form){
        const dt=Math.max(16,now-h.time)
        h.vx=fresh?0:.72*(center.x-h.center.x)/dt+.28*h.vx
        h.vy=fresh?0:.72*(center.y-h.center.y)/dt+.28*h.vy
      }
      h.center=center
      h.points=fp
      h.world=world
      h.time=now
      h.missing=false
      if(!h.side || confidence>.85) h.side=side
      h.confidence=confidence
      h.palmNormal=normal(world,h.side)
      h.angle=Math.atan2((p[0].x-p[9].x)*ratio,p[0].y-p[9].y)
      h.gap=gap
      if(this.form){
        h.form=handForm(h)
        if(!this.easyZoom)twoFinger(h,now,gap)
        else h.twoFinger=h.unsure=false
        const flower=!this.easyZoom,zooming=flower&&this.intent==='ZOOM'
        // While zooming or circling, and just after, other gestures must be held a little longer.
        if(flower&&((zooming&&now<this.zoomedUntil)||h.twoFinger))h.busyUntil=now+200
        const busy=flower&&now<(h.busyUntil||0),f=h.form
        // Stamens answer only to a lone index finger, never to a passing palm.
        const lone=flower&&f?.pointing&&!h.twoFinger&&!h.unsure&&f.lone
        h.oneCount=lone?(h.oneCount||0)+1:0
        h.one=h.oneCount>=(busy?3:2)
        const aim=!!(h.twoFinger || f?.pointing || (!f?.curled && !this.form.active && gap<.66))
        // One or two odd frames must not break a zoom.
        h.aimCount=aim?(h.aimCount||0)+1:0
        h.aiming=zooming?h.aimCount>=3:aim
        // Pinching stays instant from a lone hand; two open palms need a second frame, moving ones a third.
        h.busy=busy
        h.need=busy?3:zooming?2:1
      }
      const data={id:h.id,point:h.index,thumb:h.thumb,hand:h}
      this.emit('pointerMove',data)
      if(dual&&!this.form) { this.release(h); continue }
      if(this.form&&!h.pinched&&(h.form?.curled || (this.form.active&&!h.form?.pointing) || (h.form&&h.form.amount<.42&&!h.form.pointing))){
        h.count=0
        continue
      }
      const toggle=h.pinched ? gap>=this.config.exit : gap<=this.config.enter&&!(this.form&&!this.easyZoom&&(h.twoFinger||!touching(h)))
      h.count=toggle?h.count+1:0
      if(h.count>=(h.pinched?this.config.confirm:Math.max(h.need||1,this.config.confirm))) {
        h.pinched=!h.pinched
        if(this.form&&!h.pinched)this.releasedUntil=now+200
        h.count=0
        this.emit(h.pinched?'pinchStart':'pinchEnd',data)
      } else if(h.pinched) this.emit('pinchMove',data)
    }
    if(dual&&!this.form) for(const h of this.hands) this.release(h)
    if(this.form && (dual||!this.hands.length)){this.form.reset();this.wave.clear()}
    if(!visible.length || visible.length!==this.hands.length) {
      // A brief single-hand dropout inside the grace window must not freeze the
      // current view or reset an in-progress bloom; keep the last intent alive
      // until the hand really expires (handled above) or returns.
      if(this.form && this.hands.length===1 && !visible.length) return visible
      const survivor=visible[0]
      if(dual && survivor && pair && now-pair.seen<=(this.easyZoom?this.config.grace:130) &&
        !survivor.pinched && !survivor.count && !survivor.aiming && survivor.form?.amount>.5){
        this.baseline=pair
        pair.gap=true
        return visible
      }
      this.mode(this.hands.length?'AIMING':'IDLE')
      this.baseline=null
      return visible
    }
    const old=this.baseline
    const [a,b]=visible
    if(this.form) {
      const aiming=visible.some(h=>h.pinched||(h.count&&!(dual&&!this.easyZoom&&this.intent==='ZOOM'))||h.aiming)
      // An odd frame in the middle of a zoom only holds it; the span resumes from where it was.
      if(!aiming&&dual&&!this.easyZoom&&this.intent==='ZOOM'&&visible.some(h=>h.count||h.aimCount))return visible
      if(aiming || now<this.releasedUntil) {
        this.form.reset()
        this.wave.clear()
        this.mode('AIMING')
        this.baseline=null
        return visible
      }
      if(!dual){
        this.baseline=null
        if(this.form.sample(a,this.emit)){
          this.wave.clear()
          this.mode('BLOOM')
          return visible
        }
        // Gaia consumes the whole palm sample, not the legacy wrist/wave events.
        // A lightly foreshortened palm may continue, but can't initiate a turn.
        if(this.trackball){
          const steady=this.intent==='ROTATING'&&a.form?.amount>.70
          this.mode((a.form?.spread||steady)&&a.gap>=(steady?.67:.74)?'ROTATING':'AIMING')
          this.wave.clear()
          return visible
        }
        if((!a.form?.spread && !(a.form?.amount>.58)) || a.gap<.56){
          this.wave.clear()
          this.mode('AIMING')
          return visible
        }
        if(this.handRotation&&this.wrist.active)this.wave.clear()
        else if(this.wave.sample(a,now)){
          this.mode('IDLE')
          this.emit('wave',{id:a.id})
          return visible
        }
        if(this.handRotation){
          const roll=this.wrist.sample(a,now)
          this.mode(this.wrist.active?'ROTATING':'READY')
          if(roll)this.emit('rotationChange',{dx:0,dy:0,roll,id:a.id})
        } else this.mode('READY')
        return visible
      }
      // A brief change in palm foreshortening must not discard an ongoing zoom.
      // Missing hands and explicit pointing/pinching always stop it immediately.
      const easy=this.easyZoom
      // The flower asks for a slightly more open palm to start, since its petals are pinched too.
      const on=this.intent==='ZOOM'
      if(visible.every(h=>easyOpen(h,easy?(on?.42:.56):(on?.48:.64))))this.zoomUntil=now+300
      else if(!(now<this.zoomUntil && visible.every(h=>easy?easyOpen(h,.3):h.form?.amount>.3))){
        this.mode('AIMING')
        this.baseline=null
        return visible
      }
      this.mode('ZOOM')
    }
    if(dual) {
      const span=distance(a.center,b.center,ratio)
      this.baseline={span,seen:now}
      if(span>.07 && old?.span>.07 && (!old.gap || now-old.seen<=this.config.grace)) {
        const scale=span/old.span
        // Ignore small incidental palm spacing changes when returning from a pull.
        const moving=now<old.activeUntil
        const change=this.form?Math.abs(Math.log(scale)):Math.abs(scale-1)
        const threshold=this.form?(moving ? .0009 : .015):(moving ? .0015 : .005)
        if(change<threshold){
          old.seen=now
          old.gap=false
          this.baseline=old
        }else if(this.form?change<(this.easyZoom?(old.gap ? .5 : .8):(old.gap ? .2 : .5)):scale>.72&&scale<1.38) {
          this.baseline.activeUntil=now+(this.form?220:100)
          this.zoomedUntil=now+250
          this.emit('zoomChange',{scale:Math.pow(scale,this.easyZoom?1:.72),distance:span})
        }
      }
    } else {
      this.baseline={id:a.id,angle:a.angle}
      if(old?.id===a.id) {
        const delta=wrap(a.angle-old.angle)
        // A small entry deadband rejects isolated jitter. Once moving, pass
        // finer increments instead of waiting for another large step.
        if(Math.abs(delta)<(now<old.activeUntil ? .002:.016)) this.baseline=old
        else if(Math.abs(delta)<.6) {
          this.baseline.activeUntil=now+100
          this.emit('rotationChange',{dx:0,dy:0,roll:delta,id:a.id})
        }
      }
    }
    return visible
  }
}

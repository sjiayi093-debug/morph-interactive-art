import {Wave} from './wave.js'
import {handForm,HandFormControl} from './handForm.js'
// Coordinates used by consumers are normalized to the mirrored view.
// Screen distances are measured in video-height units, independent of CSS size.
export const defaults = { enter: .28, exit: .42, confirm: 2, grace: 150, jump: .34 }
const distance = (a,b,ratio) => Math.hypot((a.x-b.x)*ratio,a.y-b.y)
const wrap = d => Math.atan2(Math.sin(d),Math.cos(d))

function targetPoint(previous,point,ratio) {
  const next={x:1-point.x,y:point.y,z:point.z}
  return previous && distance(previous,next,ratio)<.0015 ? previous : next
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

export class Gestures {
  constructor(emit,options={}) {
    this.emit=(type,data={})=>emit(type,{source:'hand',...data})
    this.config={...defaults,...options}
    this.hands=[]
    this.serial=0
    if(options.expressive){this.form=new HandFormControl();this.wave=new Wave()}
  }

  release(hand) {
    if (hand.pinched) this.emit('pinchEnd',{id:hand.id,point:hand.index,interrupted:true})
    hand.pinched=false
    hand.count=0
  }

  reset(reason='reset') {
    for(const h of this.hands) this.release(h)
    if(this.hands.length) this.emit('trackingLost',{reason,ids:this.hands.map(h=>h.id)})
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
    this.emit('trackingLost',{ids:lost.map(h=>h.id),remaining:this.hands.length})
    if(!this.hands.length) this.emit('inputReset',{reason:'lost'})
  }

  frame(result,now,width,height) {
    this.expire(now)
    const ratio=width/height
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
      h.index=targetPoint(fresh?null:h.index,p[8],ratio)
      h.thumb=targetPoint(fresh?null:h.thumb,p[4],ratio)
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
      h.points=p
      h.world=world
      h.time=now
      h.missing=false
      if(!h.side || confidence>.85) h.side=side
      h.confidence=confidence
      h.palmNormal=normal(world,h.side)
      h.angle=Math.atan2((p[0].x-p[9].x)*ratio,p[0].y-p[9].y)
      h.gap=gap
      if(this.form)h.form=handForm(h)
      const data={id:h.id,point:h.index,thumb:h.thumb,hand:h}
      this.emit('pointerMove',data)
      if(dual&&!this.form) { this.release(h); continue }
      if(this.form&&!h.pinched&&(h.form?.curled || this.form.active || (h.form&&h.form.amount<.42))){
        h.count=0
        continue
      }
      const toggle=h.pinched ? gap>=this.config.exit : gap<=this.config.enter
      h.count=toggle?h.count+1:0
      if(h.count>=this.config.confirm) {
        h.pinched=!h.pinched
        if(this.form&&!h.pinched)this.releasedUntil=now+200
        h.count=0
        this.emit(h.pinched?'pinchStart':'pinchEnd',data)
      } else if(h.pinched) this.emit('pinchMove',data)
    }
    if(dual&&!this.form) for(const h of this.hands) this.release(h)
    if(this.form && (dual||!visible.length)){this.form.reset();this.wave.clear()}
    if(!visible.length || visible.length!==this.hands.length) {
      this.baseline=null
      return visible
    }
    const old=this.baseline
    const [a,b]=visible
    if(this.form) {
      const pinching=visible.some(h=>h.pinched||h.count||h.gap<.39)
      const blocked=dual ? pinching||!visible.every(h=>h.form?.spread)
        : a.pinched || (!this.form.active&&!a.form?.curled&&pinching)
      if(blocked)this.form.reset()
      if(blocked || now<this.releasedUntil || (!dual && this.form.sample(a,this.emit))) {
        this.wave.clear()
        this.baseline=null
        return visible
      }
      if(!dual && this.wave.sample(a,now)){
        this.emit('wave',{id:a.id})
        this.baseline=null
        return visible
      }
    }
    if(dual) {
      const span=distance(a.center,b.center,ratio)
      this.baseline={span}
      if(span>.07 && old?.span>.07) {
        const scale=span/old.span
        // Ignore small incidental palm spacing changes when returning from a pull.
        const threshold=now<old.activeUntil ? .0015 : (this.form ? .022 : .005)
        if(Math.abs(scale-1)<threshold)this.baseline=old
        else if(scale>.72 && scale<1.38) {
          this.baseline.activeUntil=now+100
          this.emit('zoomChange',{scale:Math.pow(scale,.72),distance:span})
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

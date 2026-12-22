import test from 'node:test'
import assert from 'node:assert/strict'
import {analytics} from '../src/analytics.js'
import {play,fail,lifecycle,inputSource} from '../src/metrics.js'

const wait=ms=>new Promise(r=>setTimeout(r,ms))

test('Umami analytics: camera auth results, gesture triggers, all 5 failure categories, throttling, opt-out and zero PII/landmark leakage',async()=>{
  const sent=[]
  let clock=1000
  const events=new EventTarget()
  const hub={index:0,busy:false,circling:false,ribbonActive:false,intent:'IDLE',world:{ribbonActive:false}}
  const emit=(name,detail)=>events.dispatchEvent(new CustomEvent(name,{detail}))

  const tracker=analytics({events},hub,{
    websiteId:'84ba0db5-d088-404a-bb1f-cd3bc5b51231',
    now:()=>clock,
    noHandMs:40,
    missDelayMs:20,
    track:(name,data)=>sent.push([name,data])
  })
  assert.ok(tracker?.enabled)

  // 1) Camera auth outcomes
  lifecycle('camera_auth','cancel')
  clock+=1500
  lifecycle('camera_auth','denied')
  clock+=1500
  lifecycle('camera_auth','granted')
  assert.deepEqual(sent.slice(0,3),[
    ['camera_auth',{result:'cancel',world:'couture'}],
    ['camera_auth',{result:'denied',world:'couture'}],
    ['camera_auth',{result:'granted',world:'couture'}]
  ])

  // 2) Failure type 1: no_hand_10s when no hand appears after camera grant
  await wait(65)
  assert.deepEqual(sent.at(-1),['gesture_fail',{world:'couture',reason:'no_hand_10s'}])

  // 3) Gesture triggers + continuous throttling (mouse actions are ignored for gesture_trigger)
  clock+=5000
  inputSource('mouse')
  play('petal_pull',false,'mouse')
  const countBefore=sent.length
  inputSource('hand')
  play('rotate',true,'hand')
  play('rotate',true,'hand') // throttled within 4s cooldown
  assert.equal(sent.length,countBefore+1)
  assert.deepEqual(sent.at(-1),['gesture_trigger',{world:'couture',gesture:'rotate'}])

  // 4) Failure type 2: lost_mid_action when tracking drops while circling / zooming
  clock+=5000
  hub.circling=true
  emit('trackingLost',{ids:[1]})
  hub.circling=false
  assert.deepEqual(sent.at(-1),['gesture_fail',{world:'couture',reason:'lost_mid_action'}])

  // 5) Failure type 3: pinch_miss when pinching and dragging empty space without grabbing a petal or ribbon
  clock+=5000
  emit('pinchStart',{source:'hand',id:1,point:{x:.2,y:.2}})
  emit('pinchMove',{source:'hand',id:1,point:{x:.3,y:.25}})
  emit('pinchEnd',{source:'hand',id:1,point:{x:.3,y:.25},interrupted:false})
  await wait(40)
  assert.deepEqual(sent.at(-1),['gesture_fail',{world:'couture',reason:'pinch_miss'}])

  // Successful petal grab pinch never reports pinch_miss
  clock+=5000
  const beforeGrab=sent.filter(e=>e[0]==='gesture_fail'&&e[1].reason==='pinch_miss').length
  emit('pinchStart',{source:'hand',id:2,point:{x:.5,y:.5}})
  play('petal_pull',false,'hand')
  emit('pinchMove',{source:'hand',id:2,point:{x:.6,y:.55}})
  emit('pinchEnd',{source:'hand',id:2,point:{x:.6,y:.55},interrupted:false})
  await wait(40)
  assert.equal(sent.filter(e=>e[0]==='gesture_fail'&&e[1].reason==='pinch_miss').length,beforeGrab)

  // 6) Failure type 4a/4b/4c: circle_abort, wave_abort, hold_short
  clock+=5000
  fail('circle_abort','hand')
  assert.deepEqual(sent.at(-1),['gesture_fail',{world:'couture',reason:'circle_abort'}])

  clock+=5000
  // Slow open-palm sideways move in Couture at ~20 Hz (dx=0.13 over 500ms -> speed 0.26 < 0.48) -> wave_abort
  for(let i=0;i<=10;i++){
    if(i>0)clock+=50
    emit('handSample',{hands:[{id:7,missing:false,pinched:false,gap:.8,center:{x:.3+i*.013,y:.5},form:{spread:true,amount:.9}}]})
  }
  clock+=40
  emit('handSample',{hands:[{id:7,missing:false,pinched:false,gap:.8,center:{x:.43,y:.51},form:{spread:false,amount:.2,curled:true}}]})
  assert.deepEqual(sent.at(-1),['gesture_fail',{world:'couture',reason:'wave_abort'}])

  // Switch to Gaia and test short fist hold (420ms < 800ms required) -> hold_short
  clock+=5000
  hub.index=1
  lifecycle('arrive',1)
  assert.deepEqual(sent.at(-1),['world_enter',{world:'gaia'}])
  emit('handSample',{hands:[{id:9,missing:false,pinched:false,form:{curled:true,amount:.12}}]})
  clock+=420
  emit('handSample',{hands:[{id:9,missing:false,pinched:false,form:{curled:false,amount:.85,spread:true}}]})
  assert.deepEqual(sent.at(-1),['gesture_fail',{world:'gaia',reason:'hold_short'}])

  // 7) Failure type 5: no_gesture_session when camera is open with hand detected >= 15s and 0 gestures
  clock+=5000
  lifecycle('camera_auth','granted')
  for(let i=0;i<80;i++){
    clock+=200
    emit('handSample',{hands:[{id:11,missing:false,pinched:false,form:{curled:false,amount:.7}}]})
  }
  lifecycle('camera_close','user')
  assert.deepEqual(sent.at(-1),['gesture_fail',{world:'gaia',reason:'no_gesture_session'}])

  // 8) Local opt-out immediately halts all tracking
  clock+=5000
  tracker.setEnabled(false)
  const frozen=sent.length
  play('zoom',true,'hand')
  fail('circle_abort','hand')
  assert.equal(sent.length,frozen)

  // 9) Privacy invariant: no event payload ever contains numbers, arrays, coordinates, landmarks or URLs
  for(const [,payload] of sent){
    for(const [k,v] of Object.entries(payload)){
      assert.ok(['world','gesture','reason','result'].includes(k),`unexpected key ${k}`)
      assert.equal(typeof v,'string')
      assert.ok(!/[0-9]{3}|http|point|landmark|x|y/i.test(k))
    }
  }
})

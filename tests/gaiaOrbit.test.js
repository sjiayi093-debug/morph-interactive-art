import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {gaia} from '../src/gaia.js'

test('Gaia orbit has an invisible pick anchor and shows help only while held',()=>{
  const w=gaia(new T.OrthographicCamera(0,1672,0,-941,1,4000),{})
  const s=w.space
  w.update(0,.016)
  const p=s.halo.position.clone()
  const d={source:'hand',hand:{form:{pointing:true}},id:1,point:{x:.5+p.x/1672,y:.5-(p.y+15)/941}}
  w.point(d)
  assert.notEqual(w.hint,'ring')
  assert.equal(s.ring.children.length,0)
  w.press(d)
  assert.equal(w.hint,'ring')
  w.update(.3,.3)
  assert.ok(p.equals(s.halo.position))
  assert.equal(s.ring.children.length,0)
  const old=s.ring.rotation.clone()
  w.move({...d,point:{x:d.point.x-.06,y:d.point.y+.05}})
  assert.ok(!s.ring.rotation.equals(old))
  w.release(d)
  assert.notEqual(w.hint,'ring')
  assert.ok(!w.paths.pending)
  w.update(.5,.2)
  assert.ok(!p.equals(s.halo.position))
  assert.equal(s.shards.length,6)
})

test('orbit preserves viewport fitting, back occlusion and hit testing after tilt',()=>{
  const w=gaia(new T.OrthographicCamera(0,1672,0,-941,1,4000),{})
  const s=w.space
  for(const halfWidth of [837,492.5]){
    s.reset()
    for(let i=0;i<64;i++){
      s.update(i,1/60,halfWidth)
      const p=s.halo.position
      assert.ok(Math.abs(p.length()-(halfWidth<500?490.72:565))<.01)
      assert.equal(s.nearNode(p,25),p.z>0||Math.hypot(p.x,p.y)>384)
    }
    s.tilt(.1,.04)
    s.update(65,1/60,halfWidth)
    assert.ok(Math.abs(s.halo.position.x)<halfWidth)
  }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera} from 'three'
import {gaia} from '../src/gaia.js'

function setup(){
  const sounds=[]
  const g=gaia(new OrthographicCamera(0,1672,0,-941,1,4000),{crystal:k=>sounds.push(k)})
  g.update(0,.016)
  // Former anchor projected at t=0, inside the visible globe.
  const d={id:1,source:'hand',hand:{form:{pointing:true}},point:{x:.671,y:.582}}
  return {g,d,sounds}
}

test('former picking area accepts fingertip drawing, pulses and links',()=>{
  const {g,d,sounds}=setup()
  assert.ok(!('nearNode' in g.space || 'tilt' in g.space || 'grip' in g.space))
  g.point(d)
  assert.equal(g.hint,'aurora')
  // Linking is mouse / touch only.
  const m={...d,source:'mouse'}
  g.press(m);g.release(m)
  assert.ok(g.paths.pending)
  const next={...m,point:{x:.43,y:.49}}
  g.press(next);g.release(next)
  assert.equal(g.paths.count,1)
  assert.deepEqual(sounds,['pulse','link'])
})

test('drag from former anchor turns the globe without a hidden control',()=>{
  const {g,d}=setup()
  d.source='mouse'
  const q=g.orbit.quaternion.clone()
  g.press(d)
  g.move({...d,point:{x:.56,y:.49}})
  g.release(d)
  g.update(.04,.04)
  assert.ok(q.angleTo(g.orbit.quaternion)>.001)
  assert.equal(g.paths.pending,false)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {gaia} from '../src/gaia.js'
function setup(){
  const c=new T.OrthographicCamera(0,1672,0,-941,1,4000)
  c.position.z=1800
  const sounds=[],g=gaia(c,{crystal:k=>sounds.push(k)})
  let t=0
  function tick(n=1){for(let i=0;i<n;i++)g.update(t+=1/60,1/60)}
  tick()
  const data=(x,y=.48)=>({id:1,point:{x,y},source:'mouse'})
  function tap(x){g.press(data(x));tick(4);g.release(data(x))}
  return {g,tick,sounds,tap,data}
}
test('Gaia surface trail, local arc, 8s expiry, bounded pool and clearing',()=>{
  const {g,tick,tap,data,sounds}=setup()
  g.point(data(.4));g.point(data(.43));tick()
  assert.equal(g.paths.trail.count,2)
  tap(.4);tick(485);tap(.58)
  assert.equal(g.paths.count,0)
  g.rotate(.3);tick(40);tap(.45)
  assert.equal(g.paths.count,1)
  assert.deepEqual(sounds,['pulse','pulse','link'])
  const l=g.paths.links[0],p=l.endpoints[0].clone()
  g.drag(.22);tick(35)
  assert.ok(p.equals(l.endpoints[0])&&Math.abs(p.length()-385)<.01)
  for(let i=0;i<6;i++){tap(.38);tap(.62)}
  assert.equal(g.paths.count,5)
  g.paths.clear();assert.equal(g.paths.count,0)
  assert.equal(g.paths.pending,false)
})
test('Gaia: missed and held pinches, drags and interrupted input do not create pulses',()=>{
  const {g,tick,tap,data,sounds}=setup()
  tap(.01)
  g.press(data(.41));tick(34);g.release(data(.41))
  g.press(data(.41));g.move(data(.58));g.release(data(.58))
  g.press(data(.41));g.release({...data(.41),interrupted:true})
  assert.deepEqual(sounds,[])
})
test('one held fist toggles once, re-arms on open and yields to dual fists',()=>{
  const {g,tick,sounds}=setup()
  const h={id:1,form:{curled:true,amount:.12}},b={...h,id:2}
  for(let i=0;i<50;i++)g.sample([h],i*40)
  tick(120);assert.ok(g.night>.98)
  assert.deepEqual(sounds,['night'])
  g.sample([{id:1,form:{spread:true,amount:.91}}],2000)
  for(let i=0;i<15;i++)g.sample([h],2040+i*40)
  for(let i=0;i<34;i++)g.sample([h,b],2640+i*40)
  assert.ok(g.gate.armed);assert.deepEqual(sounds,['night'])
})
test('node takes priority over sphere, retains tilt, and gravity releases',()=>{
  const {g,tick,data}=setup()
  const project=p=>data(.5+p.x/1672,.5-(p.y+15)/941)
  const node=project(g.space.halo.position)
  const old=g.space.ring.rotation.x
  g.press(node);g.move(data(node.point.x+.1,node.point.y-.09));g.magnify(1.4);tick(25)
  assert.equal(g.pose.zoom,1)
  g.release(node);tick(45)
  assert.ok(Math.abs(g.space.ring.rotation.x-old)>.2)
  assert.equal(g.paths.pending,false)
  const shard=g.space.shards[0].m
  g.point(project(shard.position));assert.ok(g.space.attracted)
  tick(35);assert.equal(g.space.attracted,false)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {OrthographicCamera,Vector3} from 'three'
import {lumina} from '../src/lumina.js'

test('S5 synthetic: projected mantle and moving strings keep separate hit targets after zoom',()=>{
  const camera=new OrthographicCamera(0,1672,0,-941,1,4000)
  camera.position.z=1800
  camera.updateMatrixWorld()
  const notes=[]
  const w=lumina(camera,{pluck:i=>notes.push(i)})
  function project(x,y){
    const p=w.toWorld(x,y)
    const q=new Vector3(p.x,p.y,0).project(camera)
    return {x:(q.x+1)*.5,y:(1-q.y)*.5}
  }
  let t=0
  const pinch=point=>({point,id:5,source:'hand'})
  for(const factor of [1.24,.68]){
    w.magnify(factor,true)
    for(let i=0;i<36;i++)w.update(t+=1/60,1/60)
    assert.ok(Math.abs(w.pose.zoom-(factor>1?1.24:1.24*.68))<.015)
    assert.equal(w.steerStart(pinch(project(-215,135))),false)
    assert.ok(w.pinchDown(pinch(project(-5,62))))
    assert.ok(w.steering)
    w.pinchUp({id:5})
    for(const s of w.strings){
      // Probe between the vertices of the rendered strip instead of at a sample.
      const j=13,k=j*6,a=s.geo.attributes.position.array
      const x=(a[k]+a[k+3]+a[k+6]+a[k+9])/4
      const y=(a[k+1]+a[k+4]+a[k+7]+a[k+10])/4
      assert.ok(w.pinchDown(pinch(project(x,y))))
      assert.equal(w.steering,false)
      assert.equal(s.held,true)
      assert.ok(Math.abs(s.pullT-.375)<.001)
      const dx=s.world[2*j+2]-s.world[2*j],dy=s.world[2*j+3]-s.world[2*j+1]
      assert.ok(Math.abs(s.px*dx+s.py*dy)<.001)
      w.pinchMove(pinch(project(x+s.px*58,y+s.py*58)))
      assert.ok(Math.abs(s.pull-58)<.01)
      w.pinchUp({id:5})
      assert.equal(s.held,false)
      assert.equal(notes.at(-1),s.i)
    }
  }
  assert.equal(w.pulls,10)
  assert.equal(notes.length,10)
})

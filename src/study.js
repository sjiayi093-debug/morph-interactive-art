import * as T from 'three'
import { ParametricGeometry } from 'three/addons/geometries/ParametricGeometry.js'

export function study() {
  const scene = new T.Scene()
  const c = document.createElement('canvas')
  c.width = 1024; c.height = 512
  const ctx=c.getContext('2d')
  const gradient=ctx.createLinearGradient(0,0,0,512)
  for(const [at,color] of [[0,'#080a13'],[.18,'#596180'],[.33,'#fafafa'],[.36,'#080810'],[.62,'#010103'],[.83,'#bcc1d0'],[.98,'#15121d']]) gradient.addColorStop(at,color)
  ctx.fillStyle=gradient; ctx.fillRect(0,0,1024,512)
  ctx.fillStyle='white'
  for(const x of [50,92,354,640,905])ctx.fillRect(x,35,x%5?24:49,350)
  const env=new T.CanvasTexture(c)
  env.mapping=T.EquirectangularReflectionMapping
  env.colorSpace=T.SRGBColorSpace
  scene.environment=env
  const {sin,cos,PI}=Math
  const geo=new ParametricGeometry((u,v,out)=>{
    const a=2*PI*u,b=2*PI*v, twist=1.5*a+.22*sin(3*a)
    const x=.55*cos(b), y=.18*sin(b)
    const r=1.04+.13*cos(3*a)+x*cos(twist)-y*sin(twist)
    out.set(r*cos(a),r*sin(a),.37*sin(3*a)+x*sin(twist)+y*cos(twist))
  },240,64)
  const mat=new T.MeshPhysicalMaterial({metalness:1,roughness:.145,envMapIntensity:2.1,side:T.DoubleSide})
  const object=new T.Mesh(geo,mat)
  scene.add(object)
  return {scene,object,dispose(){geo.dispose();mat.dispose();env.dispose()}}
}

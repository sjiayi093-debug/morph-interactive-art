import * as T from 'three'

export function beacon(size,color=0x78dfff){
  const material=new T.ShaderMaterial({
    uniforms:{tint:{value:new T.Color(color)}},
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`varying vec2 v;
    void main(){v=uv-.5;
      vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);
      c.xy+=position.xy*length(modelMatrix[0].xyz);
      gl_Position=projectionMatrix*c;}`,
    fragmentShader:`varying vec2 v;uniform vec3 tint;
      void main(){float f=length(v);
      float b=exp(-f*f*33.)*.34+exp(-f*f*156.)*.82+1.5*(1.-smoothstep(.047,.069,f));
      gl_FragColor=vec4(tint+vec3(.8)*exp(-f*f*270.),b);}`})
  const m=new T.Mesh(new T.PlaneGeometry(size,size),material)
  m.renderOrder=9
  return m
}

export function sky(scene,pivot,material){
  const stars=new T.BufferGeometry(),points=[],colors=[]
  let seed=1329
  const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  for(let i=0;i<810;i++){
    points.push(2600*(rand()-.5),2200*(rand()-.5),-900-rand()*370)
    const l=.056+.54*rand()**5
    colors.push(l*.42,l*.76,l)
  }
  stars.setAttribute('position',new T.Float32BufferAttribute(points,3))
  stars.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const dust=new T.Points(stars,new T.PointsMaterial({size:1.25,vertexColors:true,sizeAttenuation:false,transparent:true,opacity:.65,depthWrite:false}))
  scene.add(dust)
  const ring=new T.Group()
  pivot.add(ring)
  ring.rotation.order='ZXY'
  ring.rotation.z=.278
  ring.rotation.x=-1.215
  const track=new T.Mesh(new T.TorusGeometry(459,1.25,8,384),
    new T.MeshBasicMaterial({color:0xe1edff,transparent:true,opacity:.84,depthWrite:false}))
  track.renderOrder=6
  ring.add(track)
  const node=beacon(79)
  ring.add(node)
  const satellites=[node,beacon(24),beacon(18)]
  ring.add(...satellites.slice(1))
  const halo=new T.Mesh(new T.RingGeometry(21,22,72,1),new T.MeshBasicMaterial({color:0x86e8ff,transparent:true,opacity:.67,depthWrite:false}))
  halo.renderOrder=8
  pivot.add(halo)
  const shards=[],ball=new T.SphereGeometry(1,48,30)
  for(const [x,y,z,r] of [[-507,-8,52,18],[418,284,-105,10],[447,-186,93,19],[-480,-55,-42,4.2],[394,-239,26,5.4],[258,17,404,4.5]]){
    const m=new T.Mesh(ball,material)
    m.renderOrder=7
    m.scale.set(r,r*1.83,r*.97)
    m.position.set(x,y,z)
    pivot.add(m)
    shards.push({m,x,y,z,r})
  }
  function update(t){
    dust.position.set(pivot.position.x,pivot.position.y,0)
    dust.rotation.z=.004*t
    for(let i=0;i<satellites.length;i++){
      const a=-1.126+i*2.35+t*(.105+.042*i)
      satellites[i].position.set(459*Math.cos(a),459*Math.sin(a),0)
    }
    halo.position.copy(node.position).applyQuaternion(ring.quaternion)
    for(const [i,s] of shards.entries()){
      const a=t*(.46+i*.033)+i*1.6
      s.m.position.set(s.x+9*Math.sin(a),s.y+14*Math.cos(a),s.z+33*Math.cos(a*.71))
      s.m.rotation.set(.12*Math.cos(a),.24*Math.sin(a*.89),-.69+.19*Math.sin(a))
    }
  }
  return {ring,shards,halo,node,track,dust,update}
}

import * as T from 'three'

const radius=459,arc=Math.PI*2*.20
// The canvas is transparent over the studio background. Premultiply light
// and let alpha fall with it, including at the edges of the billboard.
const glow={premultipliedAlpha:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}

// Retain the original ring plane. Its local y determines camera depth after
// the X tilt. Rotation about the view axis doesn't affect the falloff.
function orbitLine(ring){
  const geometry=new T.TorusGeometry(radius,.75,8,512)
  const {position,uv}=geometry.attributes
  const tint=new T.BufferAttribute(new Float32Array(position.count*4),4)
  geometry.setAttribute('color',tint)
  const track=new T.Mesh(geometry,new T.MeshBasicMaterial({
    vertexColors:true,transparent:true,opacity:.84,depthWrite:false
  }))
  track.renderOrder=6
  ring.add(track)
  let tilt
  function shade(){
    if(tilt===ring.rotation.x)return
    tilt=ring.rotation.x
    const slope=Math.sin(tilt)/radius
    for(let i=0;i<position.count;i++){
      const a=uv.getX(i)*Math.PI*2
      const near=T.MathUtils.smoothstep(position.getY(i)*slope,-.88,.93)
      const light=.52+.48*Math.sin(3*a+.7*Math.sin(2*a)+.22)
      const strength=(.16+.63*near)*(.32+.68*light)
      tint.setXYZW(i,.48+.16*near,.76+.08*near,1,strength)
    }
    tint.needsUpdate=true
  }
  shade()
  return {track,shade}
}

// Camera-facing cross sections along a circular 3D arc. The head is at
// local zero. The depth of every segment is tested against the relief.
function plume(){
  const vertices=[],uv=[],indices=[]
  for(let i=0;i<=160;i++){
    const u=i/160,a=-arc*u
    for(const edge of [-1,1]){
      vertices.push(radius*(Math.cos(a)-1),radius*Math.sin(a),0)
      uv.push(u,edge)
    }
    const k=2*i
    if(i)indices.push(k-2,k-1,k,k,k-1,k+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices)
  const m=new T.ShaderMaterial({...glow,side:T.DoubleSide,
    uniforms:{radius:{value:radius}},
    vertexShader:`
      uniform float radius;
      varying vec2 path;
      varying float light;
      void main(){
        path=uv;
        vec3 radial=position+vec3(radius,0.,0.);
        vec3 tangent=mat3(modelViewMatrix)*vec3(-radial.y,radial.x,0.);
        vec4 center=modelViewMatrix*vec4(position,1.);
        float scale=length(modelViewMatrix[0].xyz);
        float z=(center.z-modelViewMatrix[3].z+modelViewMatrix[0].z*radius)/(scale*radius);
        light=.42+.58*smoothstep(-.85,.8,z);
        center.xy+=normalize(vec2(-tangent.y,tangent.x))*uv.y*scale*(8.+14.*uv.x);
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader:`
      varying vec2 path;
      varying float light;
      void main(){
        float u=path.x,d=path.y*path.y;
        float core=exp(-d*50.-u*12.);
        float stream=exp(-d*12.-u*3.2);
        float mist=exp(-d*4.)*(.17+.14*sin(u*3.14));
        vec3 rgb=vec3(.72,.87,1.)*core*.70+vec3(.26,.64,1.)*stream*.54+vec3(.30,.61,.94)*mist;
        float fade=(1.-smoothstep(.18,1.,u))*light*(1.-smoothstep(.58,1.,d));
        gl_FragColor=vec4(rgb,rgb.b)*fade;
      }`})
  m.forceSinglePass=true
  const tail=new T.Mesh(g,m)
  tail.renderOrder=7
  return tail
}

function stardust(){
  const count=15
  const g=new T.BufferGeometry(),centers=new T.BufferAttribute(new Float32Array(count*3),3)
  centers.setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',centers)
  const energy=new T.BufferAttribute(new Float32Array(count),1).setUsage(T.DynamicDrawUsage)
  g.setAttribute('energy',energy)
  const points=new T.Points(g,new T.ShaderMaterial({...glow,
    vertexShader:`
      attribute float energy;
      varying float level;
      void main(){
        level=energy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp((1.7+3.4*energy)*length(modelViewMatrix[0].xyz),1.,6.);
      }`,
    fragmentShader:`
      varying float level;
      void main(){
        vec2 p=gl_PointCoord-.5;
        gl_FragColor=vec4(.68,.87,1.,1.)*level*exp(-dot(p,p)*15.);
      }`}))
  points.renderOrder=8
  points.frustumCulled=false
  function drift(time){
    for(let i=0;i<count;i++){
      const seed=i*2.39996
      const u=(i/count+time*(.066+.015*Math.sin(seed)))%1
      const a=-arc*(.014+.83*u)
      const spread=6+u*20
      const r=radius+spread*Math.sin(seed+.7*u)
      centers.setXYZ(i,r*Math.cos(a)-radius,r*Math.sin(a),spread*Math.cos(seed*1.8))
      energy.setX(i,Math.min(u*13,1)*(1-u)*(.71+.35*Math.cos(2.7*seed)))
    }
    centers.needsUpdate=energy.needsUpdate=true
  }
  return {points,drift}
}

function nucleus(){
  const m=new T.ShaderMaterial({...glow,uniforms:{power:{value:1}},
    vertexShader:`
      varying vec2 v;
      void main(){
        v=uv-.5;
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        center.xy+=position.xy*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader:`
      varying vec2 v;
      uniform float power;
      void main(){
        float r=dot(v,v);
        vec3 ice=vec3(.14,.61,1.)*(.24*exp(-r*29.)+.78*exp(-r*165.));
        vec3 white=vec3(.96,.99,1.)*(1.-smoothstep(.028,.056,sqrt(r)));
        gl_FragColor=vec4(ice+white,ice.b+white.b)*power;
      }`})
  const star=new T.Mesh(new T.PlaneGeometry(80,80),m)
  star.renderOrder=9
  return star
}

export function comet(ring,pivot){
  const {track,shade}=orbitLine(ring)
  const node=new T.Group(),star=nucleus(),dust=stardust()
  node.add(plume(),dust.points,star)
  ring.add(node)
  // Keep the picking anchor independent from the two transient accents.
  const halo=new T.Group()
  const hint=new T.MeshBasicMaterial({color:0xabeaff,transparent:true,opacity:0,depthWrite:false})
  const bracket=new T.RingGeometry(17.8,18.9,24,1,-.62,1.24)
  for(const angle of [0,Math.PI]){
    const mark=new T.Mesh(bracket,hint)
    mark.rotation.z=angle
    mark.renderOrder=10
    halo.add(mark)
  }
  pivot.add(halo)
  function update(time,dt,over,held){
    shade()
    const a=-1.126+time*.105
    node.position.set(radius*Math.cos(a),radius*Math.sin(a),0)
    node.rotation.z=a
    halo.position.copy(node.position).applyQuaternion(ring.quaternion)
    const k=-Math.expm1(-dt*21)
    hint.opacity+=((over&&!held ? .77 : 0)-hint.opacity)*k
    for(const mark of halo.children)mark.visible=hint.opacity>.005
    const power=star.material.uniforms.power
    power.value+=((held?1.38:over?1.12:1)-power.value)*k
    dust.drift(time)
  }
  return {track,node,halo,update}
}

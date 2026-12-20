import * as T from 'three'

const radius=565,arc=Math.PI*2*.24
// The canvas is transparent over the studio background. Premultiply light
// and let alpha fall with it, including at the edges of the billboard.
const glow={premultipliedAlpha:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}

// One depth-tested circle. Each vertex pair spans the same cross-section,
// combining a silver ridge, a translucent blue shoulder and a faint halo.
function orbitLine(ring){
  const geometry=new T.BufferGeometry(),points=[],uv=[],indices=[]
  for(let i=0;i<=640;i++){
    const a=i*Math.PI*2/640
    for(const edge of [-1,1]){
      points.push(radius*Math.cos(a),radius*Math.sin(a),0)
      uv.push(a,edge)
    }
    const k=2*i
    if(i)indices.push(k-2,k-1,k,k,k-1,k+1)
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.setIndex(indices)
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,
    uniforms:{halfWidth:{value:1.125},fade:{value:.84},fit:{value:1}},
    vertexShader:`
      uniform float fit;
      varying float offset,light;
      void main(){
        vec4 c=modelViewMatrix*vec4(position,1.);
        vec3 tangent=mat3(modelViewMatrix)*vec3(-position.y,position.x,0.);
        float scale=length(modelViewMatrix[0].xyz);
        float z=(c.z-modelViewMatrix[3].z)/(scale*length(position));
        float a=uv.x;
        float glint=.5+.5*sin(3.*a+.7*sin(2.*a)+.22);
        light=(.49+.40*smoothstep(-.86,.95,z))*(.76+.24*glint);
        // Let the arcs above the right and below the left silhouette
        // dissolve into space. Keep the luminous trail independent.
        float gap=pow(.5+.5*cos(2.*a-1.24),9.);
        light*=.70*(1.18-1.12*gap);
        offset=uv.y*9.;
        c.xy+=normalize(vec2(-tangent.y,tangent.x))*offset*scale/fit;
        gl_Position=projectionMatrix*c;
      }`,
    fragmentShader:`
      uniform float halfWidth,fade;
      varying float offset,light;
      void main(){
        float d=abs(offset);
        float edge=max(.42,.54*fwidth(offset));
        float ridge=1.-smoothstep(halfWidth-edge,halfWidth+edge,d);
        float ice=.26*exp(-.23*d*d);
        float haze=.068*exp(-.051*d*d);
        float alpha=mix(ice+haze,1.,ridge)*light*fade;
        vec3 tint=mix(vec3(.35,.72,1.),vec3(.91,.96,1.),ridge);
        gl_FragColor=vec4(tint,alpha);
      }`
  })
  material.forceSinglePass=true
  const track=new T.Mesh(geometry,material)
  track.renderOrder=6
  track.onBeforeRender=()=>{material.uniforms.fade.value=material.opacity}
  ring.add(track)
  return track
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
    uniforms:{radius:{value:radius},fit:{value:1}},
    vertexShader:`
      uniform float radius,fit;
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
        center.xy+=normalize(vec2(-tangent.y,tangent.x))*uv.y*scale/fit*(8.+14.*uv.x);
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader:`
      varying vec2 path;
      varying float light;
      void main(){
        float u=path.x,d=path.y*path.y;
        float core=exp(-d*46.-u*9.8);
        float stream=exp(-d*11.-u*2.55);
        float mist=exp(-d*4.)*(.19+.16*sin(u*3.14));
        vec3 rgb=vec3(.79,.93,1.)*core*.78+vec3(.28,.69,1.)*stream*.61+vec3(.30,.61,.94)*mist;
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
  function drift(time,radius){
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
        vec3 ice=vec3(.21,.69,1.)*(.28*exp(-r*29.)+.97*exp(-r*165.));
        vec3 white=vec3(.96,.99,1.)*(1.-smoothstep(.028,.056,sqrt(r)));
        gl_FragColor=vec4(ice+white,ice.b+white.b)*power;
      }`})
  const star=new T.Mesh(new T.PlaneGeometry(80,80),m)
  star.renderOrder=9
  return star
}

export function comet(ring,pivot){
  const track=orbitLine(ring),tail=plume()
  const node=new T.Group(),star=nucleus(),dust=stardust()
  node.add(tail,dust.points,star)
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
  function update(time,dt,over,held,halfViewport=Infinity){
    // Fit the projected ellipse horizontally at home zoom, without scaling
    // the head, the picking radius, or the user's subsequent zoom gesture.
    const extent=Math.hypot(Math.cos(ring.rotation.z),Math.sin(ring.rotation.z)*Math.cos(ring.rotation.x))
    const priorExtent=Math.hypot(Math.cos(.39),Math.sin(.39)*Math.cos(ring.rotation.x))
    const r=Math.min(radius,(halfViewport-34)/Math.min(extent,priorExtent),(halfViewport-23)/extent)
    const fit=r/radius
    track.scale.setScalar(fit)
    tail.scale.setScalar(fit)
    track.material.uniforms.fit.value=fit
    tail.material.uniforms.fit.value=fit
    const a=-1.126+time*.105
    node.position.set(r*Math.cos(a),r*Math.sin(a),0)
    node.rotation.z=a
    halo.position.copy(node.position).applyQuaternion(ring.quaternion)
    const k=-Math.expm1(-dt*21)
    hint.opacity+=((over&&!held ? .77 : 0)-hint.opacity)*k
    for(const mark of halo.children)mark.visible=hint.opacity>.005
    const power=star.material.uniforms.power
    power.value+=((held?1.38:over?1.12:1)-power.value)*k
    dust.drift(time,r)
  }
  return {track,node,halo,update}
}

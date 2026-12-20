import * as T from 'three'

// A travelling front on a corrugated ellipsoid. Separate inside/outside
// normals split the refracted crests as the wave clears the bell.
export function bloom(group,uniforms){
  const shell=new T.Mesh(new T.SphereGeometry(1,112,54),new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float uTime;
      varying vec3 p,n;
      void main(){
        p=position;
        float a=atan(p.z,p.x);
        float r=1.+(1.-p.y*p.y)*(.021*sin(9.*a+6.*p.y-uTime*2.)+.017*cos(p.y*21.+a*5.+uTime));
        n=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p*r,1.);
      }`,
    fragmentShader:`
      uniform float opacity;
      varying vec3 p,n;
      uniform float uTime;
      void main(){
        float a=atan(p.z,p.x);
        float f=1.-abs(normalize(n).z);
        float wave=sin(18.*a-6.*p.y+uTime)+.65*sin(a*37.+p.y*14.-uTime*1.7);
        float g=p.y+.09*wave+.28*cos(a*3.+uTime);
        float caustic=exp(-g*g*50.)*(.3+.7*pow(.5+.5*sin(49.*a+wave),3.));
        vec3 color=mix(vec3(.37,.84,1.),vec3(.75,.48,1.),.5+.5*sin(5.*a+g));
        gl_FragColor=vec4(color,(pow(f,2.)*.22+caustic*.44+.018)*(.66+.32*sin(13.*a+wave))*opacity);
      }`
  }))
  shell.material.uniforms={...uniforms,opacity:{value:0}}
  shell.material.forceSinglePass=true
  shell.visible=false;shell.renderOrder=7
  group.add(shell)
  const geo=new T.BufferGeometry(),count=84
  const p=new Float32Array(count*3)
  geo.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage))
  const swarm=new T.Points(geo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{gain:{value:0}},
    vertexShader:`void main(){
      gl_PointSize=clamp(6.+position.z*.13,3.,16.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:`uniform float gain;
      void main(){
        vec2 d=gl_PointCoord-.5;
        gl_FragColor=vec4(.54,1.,.91,gain*(exp(-dot(d,d)*61.)+.25*exp(-dot(d,d)*16.)));
      }`
  }))
  swarm.visible=false;swarm.frustumCulled=false;swarm.renderOrder=8
  group.add(swarm)
  return (time,dt,root,tide,growth,focus)=>{
    const full=tide>=0
    const u=full?Math.min(tide/3.2,1):growth
    shell.visible=u>=0&&u<1
    if(shell.visible){
      const r=(full?780:320)*(1-(1-u)**2)+18
      shell.position.copy(root)
      shell.scale.set(r,r*.74,r*.81)
      shell.rotation.set(.28,u*1.4,.26)
      shell.material.uniforms.opacity.value=Math.sin(Math.PI*Math.sqrt(u))*(full?.91:.52)
    }
    const gain=swarm.material.uniforms.gain
    gain.value+=((focus?1:0)-gain.value)*(1-Math.exp(-dt*9))
    swarm.visible=gain.value>.01
    if(!swarm.visible)return
    if(focus)swarm.position.set(focus.x,focus.y,54)
    for(let i=0;i<count;i++){
      const a=i*2.39996+time*(1.1+i%7*.27)
      const r=(5+i%17*1.8)*(1+.22*Math.sin(time*2+i))*(2-gain.value)
      p[3*i]=Math.cos(a)*r
      p[3*i+1]=Math.sin(a)*r*.71+Math.cos(i+time)*6
      p[3*i+2]=Math.sin(a+i)*27
    }
    geo.attributes.position.needsUpdate=true
  }
}

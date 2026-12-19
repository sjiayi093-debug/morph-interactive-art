// Offline numeric displacement field. Input: Natural Earth 1:50m land GeoJSON.
// Run node tools/gaia-land.mjs ne_50m_land.geojson from the project root.
import {readFileSync,writeFileSync} from 'node:fs'
import {deflateSync,crc32} from 'node:zlib'
const features=JSON.parse(readFileSync(process.argv[2])).features
const W=3072,H=W/2
const height=new Float32Array(W*H)
function ring(coords,value){
  const rows=new Map()
  for(let i=1;i<coords.length;i++){
    const [x,y]=coords[i-1],[a,b]=coords[i]
    const top=(90-y)*H/180,bottom=(90-b)*H/180
    for(let j=Math.ceil(Math.min(top,bottom)-.5);j+.5<Math.max(top,bottom);j++){
      const t=(j+.5-top)/(bottom-top)
      if(!rows.has(j))rows.set(j,[])
      rows.get(j).push(Math.round((180+x+(a-x)*t)*W/360))
    }
  }
  for(const [j,xs] of rows){
    xs.sort((a,b)=>a-b)
    for(let i=0;i<xs.length-1;i+=2)height.fill(value,j*W+xs[i],j*W+xs[i+1])
  }
}
for(const {geometry:g} of features){
  for(const poly of g.type==='Polygon'?[g.coordinates]:g.coordinates)
    poly.forEach((r,i)=>ring(r,i?0:1))
}
// R is the polished coastline, G and B are relief at two different radii.
function blur(a,r){
  const b=new Float32Array(a.length),out=b.slice(),n=2*r+1
  for(let y=0;y<H;y++){
    let v=0
    for(let x=-r;x<=r;x++)v+=a[y*W+(x+W)%W]
    for(let x=0;x<W;x++){
      b[y*W+x]=v/n
      v+=a[y*W+(x+r+1)%W]-a[y*W+(x+W-r)%W]
    }
  }
  for(let x=0;x<W;x++){
    let v=0
    for(let y=-r;y<=r;y++)v+=b[Math.max(0,y)*W+x]
    for(let y=0;y<H;y++){
      out[y*W+x]=v/n
      v+=b[Math.min(H-1,y+r+1)*W+x]-b[Math.max(0,y-r)*W+x]
    }
  }
  return out
}
const coast=blur(height,1),slope=blur(blur(coast,3),3),broad=blur(blur(slope,12),12)
const raw=Buffer.alloc(H*(3*W+1))
for(let i=0;i<W*H;i++){
  const k=i*3+1+Math.floor(i/W)
  raw[k]=Math.round(255*(.82*coast[i]+.18*height[i]))
  raw[k+1]=Math.round(255*slope[i])
  raw[k+2]=Math.round(255*broad[i])
}
function chunk(name,payload){
  const buf=Buffer.alloc(payload.length+12)
  buf.writeUInt32BE(payload.length);buf.write(name,4);payload.copy(buf,8)
  buf.writeUInt32BE(crc32(buf.subarray(4,-4)),buf.length-4)
  return buf
}
const header=Buffer.alloc(13)
header.writeUInt32BE(W);header.writeUInt32BE(H,4);header.set([8,2],8)
writeFileSync('public/gaia-relief.png',Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
 chunk('IHDR',header),chunk('IDAT',deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]))

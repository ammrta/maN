import {deflateSync,crc32} from 'node:zlib';
const int=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n);return b};
function chunk(type,data){
 const b=Buffer.concat([Buffer.from(type),data]);
 return Buffer.concat([int(data.length),b,int(crc32(b))]);
}
export function icon(size){
 const raw=Buffer.alloc((size+1)*size);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const a=Math.abs((x+.5)/size-.5),b=Math.abs((y+.5)/size-.5);
  const edge=.31*Math.pow(Math.max(0,1-Math.sqrt(b/.31)),2);
  raw[y*(size+1)+x+1]=a<edge||Math.hypot(a-.17,b-.17)<.027?255:10;
 }
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([int(size),int(size),Buffer.from([8,0,0,0,0])])),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
}

// Đo tóc của một VRM khi nhảy: xuyên áo và chĩa khỏi lưng. Chạy đúng vật lý của app Charakuru.
// node do_toc_khi_nhay.mjs <thư mục kit Charakuru 2.x> <nhan_vat.vrm> <dieu_nhay.vrma> [regex tên lưới tóc] [regex chuỗi tóc sau]
// Phải chạy trên bản lỗi trước: số đo của bản lỗi phải xấu, nếu không thì phép đo sai.
import {register} from 'node:module';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const [kit,vrm,vrma,reHair='hair|toc|髪',reBack='back']=process.argv.slice(2);
if(!vrma){console.log('Cần: <kit> <vrm> <vrma>');process.exit(2);}
const U=f=>pathToFileURL(path.resolve(kit,'public',f)).href;
register('data:text/javascript,'+encodeURIComponent(`export async function resolve(s,c,n){return s==='three'?{url:${JSON.stringify(U('vendor/three.module.js'))},shortCircuit:true}:n(s,c);}`),import.meta.url);
const THREE=await import('three'),{PreviewAvatar}=await import(U('preview-avatar.mjs')),{geometryOnly}=await import(U('spring-physics.mjs'));
const bytes=fs.readFileSync(vrm),json=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
const av=new PreviewAvatar({scene:new THREE.Scene()});av.setActive(true);
await av.loadVRM(new File([geometryOnly(bytes,json)],'a.vrm'));await av.loadVRMA(new File([fs.readFileSync(vrma)],'m.vrma'));
const all=av.model.getObjectsByProperty('isSkinnedMesh',true),H=new RegExp(reHair,'i'),isHair=m=>H.test(m.name),hair=all.filter(isHair),body=all.filter(m=>!isHair(m)&&!/head|face|earring|tail/i.test(m.name));
if(!hair.length||!body.length)throw Error('Không tách được lưới tóc và thân: '+all.map(m=>m.name));
const pts=ms=>{const o=[],v=new THREE.Vector3();for(const m of ms){m.skeleton.update();for(let i=0,n=m.geometry.attributes.position.count;i<n;i++){m.getVertexPosition(i,v).applyMatrix4(m.matrixWorld);o.push(v.x,v.y,v.z);}}return Float32Array.from(o);};
const idx=ms=>{const o=[];let b=0;for(const m of ms){for(const i of m.geometry.index.array)o.push(i+b);b+=m.geometry.attributes.position.count;}return o;};
const T=idx(body),hi=idx(hair),seen=new Set(),E=[];
for(let t=0;t<hi.length;t+=3)for(const [a,b] of [[0,1],[1,2],[2,0]]){const p=Math.min(hi[t+a],hi[t+b]),q=Math.max(hi[t+a],hi[t+b]),k=p*1e6+q;if(!seen.has(k)){seen.add(k);E.push(p,q);}}
function hit(P,p,q,a,b,c){const s=i=>P.B[i],h=i=>P.H[i];const ax=s(a),ay=s(a+1),az=s(a+2),e1x=s(b)-ax,e1y=s(b+1)-ay,e1z=s(b+2)-az,e2x=s(c)-ax,e2y=s(c+1)-ay,e2z=s(c+2)-az,dx=h(q)-h(p),dy=h(q+1)-h(p+1),dz=h(q+2)-h(p+2);
 const hx=dy*e2z-dz*e2y,hy=dz*e2x-dx*e2z,hz=dx*e2y-dy*e2x,det=e1x*hx+e1y*hy+e1z*hz;if(Math.abs(det)<1e-14)return false;const f=1/det,sx=h(p)-ax,sy=h(p+1)-ay,sz=h(p+2)-az,u=f*(sx*hx+sy*hy+sz*hz);if(u<0||u>1)return false;
 const rx=sy*e1z-sz*e1y,ry=sz*e1x-sx*e1z,rz=sx*e1y-sy*e1x,v=f*(dx*rx+dy*ry+dz*rz);if(v<0||u+v>1)return false;const t=f*(e2x*rx+e2y*ry+e2z*rz);return t>=0&&t<=1;}
function cuts(){const P={B:pts(body),H:pts(hair)},S=.02,g=new Map(),k=(x,y,z)=>(x+512)*1048576+(y+512)*1024+(z+512),c=v=>Math.floor(v/S);
 for(let t=0;t<T.length;t+=3){const a=T[t]*3,b=T[t+1]*3,d=T[t+2]*3,lo=[0,1,2].map(i=>c(Math.min(P.B[a+i],P.B[b+i],P.B[d+i]))),up=[0,1,2].map(i=>c(Math.max(P.B[a+i],P.B[b+i],P.B[d+i])));for(let x=lo[0];x<=up[0];x++)for(let y=lo[1];y<=up[1];y++)for(let z=lo[2];z<=up[2];z++){const q=k(x,y,z);let l=g.get(q);if(!l)g.set(q,l=[]);l.push(t);}}
 let n=0;for(let e=0;e<E.length;e+=2){const p=E[e]*3,q=E[e+1]*3,lo=[0,1,2].map(i=>c(Math.min(P.H[p+i],P.H[q+i]))),up=[0,1,2].map(i=>c(Math.max(P.H[p+i],P.H[q+i])));let ok=false;for(let x=lo[0];x<=up[0]&&!ok;x++)for(let y=lo[1];y<=up[1]&&!ok;y++)for(let z=lo[2];z<=up[2]&&!ok;z++)for(const t of g.get(k(x,y,z))||[])if(hit(P,p,q,T[t]*3,T[t+1]*3,T[t+2]*3)){ok=true;break;}if(ok)n++;}return n;}
// góc của chuỗi tóc sau so với phương thẳng đứng
const back=(json.extensions.VRMC_springBone?.springs||[]).filter(s=>H.test(s.name)&&new RegExp(reBack,'i').test(s.name)).map(s=>[s.joints[0],s.joints.at(-1)].map(j=>av.model.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(json.nodes[j.node].name))));
const A=new THREE.Vector3(),B=new THREE.Vector3(),angle=()=>back.reduce((s,[a,b])=>{a.getWorldPosition(A);b.getWorldPosition(B).sub(A);return s+Math.acos(Math.max(-1,Math.min(1,-B.y/B.length())))*180/Math.PI;},0)/back.length;
for(let i=0;i<120;i++)av.tick(1/60+1e-9);av.model.updateMatrixWorld(true);const rest=[cuts(),back.length?angle():NaN],R=[];
av.play();const N=Math.floor(av.action.getClip().duration*30);
for(let f=1;f<=N;f++){av.tick(1/60+1e-9);av.tick(1/60+1e-9);if(f%8)continue;av.model.updateMatrixWorld(true);R.push([f/30,cuts(),back.length?angle():NaN]);}
const mean=i=>R.reduce((s,r)=>s+r[i],0)/R.length,top=i=>[...R].sort((a,b)=>b[i]-a[i]).slice(0,5).map(r=>r[0].toFixed(1)+'s:'+Math.round(r[i])).join('  ');
console.log(`Đứng yên: ${rest[0]} cạnh tóc cắt áo, tóc sau lệch ${rest[1].toFixed(1)}°`);
console.log(`Cắt áo khi nhảy: trung bình ${Math.round(mean(1))}/${E.length/2} cạnh. Tệ nhất ${top(1)}`);
if(back.length)console.log(`Tóc sau lệch khỏi phương thẳng đứng: trung bình ${mean(2).toFixed(1)}° (>20° là nhìn thấy tóc chĩa khỏi lưng). Tệ nhất ${top(2)}`);else console.log('Không có chuỗi xương tóc sau khớp regex, không đo được độ chĩa.');
process.exit(0);

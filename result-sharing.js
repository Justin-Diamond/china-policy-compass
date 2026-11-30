// Self-contained share snapshots and canvas exports. No personal identifiers or raw answers.
export function encodeResult({mode,scores},axes){return btoa(JSON.stringify([1,mode,axes.map(a=>[scores[a.id].value,scores[a.id].coverage])])).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');}
export function decodeResult(token,axes){if(!/^[A-Za-z0-9_-]{1,1500}$/.test(token))throw Error('Invalid link');const [v,mode,rows]=JSON.parse(atob(token.replaceAll('-','+').replaceAll('_','/')));if(v!==1||![50,90].includes(mode)||!Array.isArray(rows)||rows.length!==axes.length)throw Error('Invalid profile');const scores={};axes.forEach((a,i)=>{const r=rows[i];if(!Array.isArray(r)||r.length!==2||!(r[0]===null||Number.isInteger(r[0])&&Math.abs(r[0])<=100)||!Number.isInteger(r[1])||r[1]<0||r[1]>100)throw Error('Invalid score');scores[a.id]={value:r[0],coverage:r[1]};});return {mode,scores};}
export async function shareResult(url,toast,native){try{if(native&&navigator.share){await navigator.share({title:'China Policy Compass results',url});return;}await navigator.clipboard.writeText(url);toast('Results link copied.');}catch(e){if(e.name==='AbortError')return;window.prompt('Copy your results link:',url);}}
// Fixed QR for the public app homepage. Includes a four-module quiet zone; no network request.
const appQR=["00000000000000000000000000000000000000000","00000000000000000000000000000000000000000","00000000000000000000000000000000000000000","00000000000000000000000000000000000000000","00001111111001111100001110010011111110000","00001000001001100111011001000010000010000","00001011101010011100000111101010111010000","00001011101011100011111110010010111010000","00001011101011001101001110010010111010000","00001000001011011111100010100010000010000","00001111111010101010101010101011111110000","00000000000010100001001101011000000000000","00001011111000111111011000001011111000000","00001111110001100000111110010011011010000","00000001101110110001110011101110101100000","00001110010110011011100111100100111110000","00001100111001000001001110101101110110000","00001101000101000111111110010111001110000","00001001101000101000010011100110010100000","00001001000000111110101001101111011000000","00001110001100100110110000110101100010000","00000100010111001100111111010011011010000","00001001111100010001010010000001101000000","00000100100000000111011011111001111110000","00001010011101101000100100101101110110000","00001010100010010111001111010010000010000","00001011011000100001110001101011101100000","00001001110110111101000001000010111010000","00001000111000111111010000111111100100000","00000000000011110010101110011000101010000","00001111111000100001001010111010101100000","00001000001010010111100001111000111100000","00001011101011011011001010101111110010000","00001011101010010011110110011100100110000","00001011101010100110001011011111011000000","00001000001001001000100011100110111000000","00001111111010101110110100111111000100000","00000000000000000000000000000000000000000","00000000000000000000000000000000000000000","00000000000000000000000000000000000000000","00000000000000000000000000000000000000000"];
const ink='#282020',muted='#655b58',red='#b91f2c';
export function drawImage(kind,d){const canvas=document.createElement('canvas');canvas.width=1400;canvas.height=(kind==='axes'?1450:kind==='map'?1500:850)+230;const g=canvas.getContext('2d');const W=canvas.width,H=canvas.height;g.fillStyle='#fffdf8';g.fillRect(0,0,W,H);g.fillStyle=red;g.fillRect(0,0,W,13);
const text=(s,x,y,size=28,color=ink,bold=false,align='left')=>{g.font=(bold?'bold ':'')+size+'px Arial,sans-serif';g.fillStyle=color;g.textAlign=align;g.fillText(String(s),x,y);};
const line=(x,y,x2,y2,color='#d8cfca',width=2)=>{g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();};
const dot=(x,y,r,color)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=color;g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();};
text('CHINA POLICY COMPASS',65,70,27,red,true);text(kind==='map'?'My China policy map':kind==='axes'?'My policy dimensions':'My profile comparisons',65,135,48,ink,true);text((d.classification?.name||'Incomplete profile')+'  ·  '+d.mode+' questions',65,185,28,muted);
if(kind==='axes'){d.axes.forEach((a,i)=>{const y=247+i*123,r=d.scores[a.id];text(a.name,65,y,30,ink,true);text(r.value===null?'Unknown':(r.value>0?'+':'')+r.value,1335,y,30,ink,true,'right');const grad=g.createLinearGradient(65,0,1335,0);grad.addColorStop(0,'#e8bf55');grad.addColorStop(.5,'#eee6e1');grad.addColorStop(1,'#bd6972');g.fillStyle=grad;g.fillRect(65,y+19,1270,15);line(700,y+13,700,y+40,'#8a807a');if(r.value!==null)dot(65+(r.value+100)/200*1270,y+26,12,red);text(a.low,65,y+65,23,muted);text(a.high,1335,y+65,23,muted,false,'right');});}
if(kind==='map'){const X=d.axes.find(a=>a.id===d.mapX),Y=d.axes.find(a=>a.id===d.mapY),L=185,T=285,S=1030;const standard=X.id==='security'&&Y.id==='economy';for(const [x,y,col] of [[L,T,'#fff2bf'],[L+S/2,T,'#deebfb'],[L,T+S/2,'#f8dddd'],[L+S/2,T+S/2,'#e0eedf']]){g.fillStyle=col;g.fillRect(x,y,S/2,S/2);}for(let i=0;i<=10;i++){line(L+i*S/10,T,L+i*S/10,T+S,i===5?'#938783':'#dfd6cb');line(L,T+i*S/10,L+S,T+i*S/10,i===5?'#938783':'#dfd6cb');}text(Y.high,700,T-25,26,ink,true,'center');text(Y.low,700,T+S+40,26,ink,true,'center');g.save();g.translate(95,T+S/2);g.rotate(-Math.PI/2);text(X.low,0,0,25,ink,true,'center');g.restore();g.save();g.translate(1305,T+S/2);g.rotate(Math.PI/2);text(X.high,0,0,25,ink,true,'center');g.restore();const px=v=>L+S*(.5+.43*v/100),py=v=>T+S*(.5-.43*v/100);const items=d.figures.filter(f=>Number.isFinite(f.scores[X.id]?.value)&&Number.isFinite(f.scores[Y.id]?.value)).map(f=>({name:f.name,x:px(f.scores[X.id].value),y:py(f.scores[Y.id].value),color:d.families[d.classify(f.scores)?.family]?.color||muted}));const used=items.map(p=>({x:p.x-12,y:p.y-12,w:24,h:24}));const u=d.scores[X.id]?.value,v=d.scores[Y.id]?.value;if(Number.isFinite(u)&&Number.isFinite(v)){const x=px(u),y=py(v);used.push({x:x-18,y:y-35,w:90,h:65});dot(x,y,15,ink);text('YOU',x+20,y-10,25,ink,true);}for(const p of items)dot(p.x,p.y,8,p.color);for(const p of items){g.font='19px Arial';const w=g.measureText(p.name).width+8,h=24;let found=null;for(const off of [15,28,45,65,90,120,160,210]){for(const [x,y] of [[p.x+off,p.y-12],[p.x-off-w,p.y-12],[p.x-w/2,p.y+off],[p.x-w/2,p.y-off-h]]){const r={x,y,w,h};if(x>L&&x+w<L+S&&y>T&&y+h<T+S&&!used.some(a=>x<a.x+a.w&&x+w>a.x&&y<a.y+a.h&&y+h>a.y)){found=r;break;}}if(found)break;}if(found){used.push(found);line(p.x,p.y,found.x+found.w/2,found.y+found.h/2,'#9e908a',1);g.fillStyle='#fffdf8';g.fillRect(found.x,found.y,found.w,found.h);text(p.name,found.x+4,found.y+18,19,ink);}else{text(p.name,p.x+10,p.y-12,17,ink);}}}
if(kind==='matches'){[d.first,d.last].forEach((f,i)=>{if(!f)return;const x=65+i*650;g.fillStyle=i?'#fce8e8':'#fff1be';g.fillRect(x,255,620,385);text(i?'FURTHEST PROFILE':'CLOSEST PROFILE',x+30,310,24,muted,true);text(f.name,x+30,390,40,ink,true);text(f.match.percent+'%',x+30,490,74,ink,true);text('Profile similarity · '+f.match.dimensions+' axes',x+30,540,25,muted);text(d.classify(f.scores)?.name||'Approximate profile',x+30,590,23,muted);});text('Comparative estimates, not measured agreement.',65,710,25,muted);}
line(65,H-250,1335,H-250);text('Discover your China policy worldview',65,H-164,32,ink,true);text('Scan to take the quiz',65,H-120,27,red,true);text('justin-diamond.github.io/china-policy-compass/',65,H-77,23,muted);const module=5,qrSize=appQR.length*module,qx=1335-qrSize,qy=H-225;g.fillStyle='#ffffff';g.fillRect(qx,qy,qrSize,qrSize);g.fillStyle='#000000';appQR.forEach((row,y)=>{for(let x=0;x<row.length;x++)if(row[x]==='1')g.fillRect(qx+x*module,qy+y*module,module,module);});return canvas;}
export async function saveImage(kind,data,toast){try{const canvas=drawImage(kind,data);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('Image unavailable');const file=new File([blob],'china-policy-compass-'+kind+'.png',{type:'image/png'});if(navigator.canShare?.({files:[file]})&&/iPhone|iPad|Android/i.test(navigator.userAgent)){try{await navigator.share({files:[file],title:'China Policy Compass'});return;}catch(e){if(e.name==='AbortError')return;}}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);toast('PNG ready to save.');}catch{toast('Unable to export image on this browser.');}}

const homepage='https://justin-diamond.github.io/china-policy-compass/';
// Reserve the full YOU marker/label and portrait borders before placing faces.
export function layoutSharePortraits(points,{left,top,size,radius=31,userBox=null}){
 const placed=[];
 const fits=(x,y)=>x-radius>=left+4&&x+radius<=left+size-4&&y-radius>=top+4&&y+radius<=top+size-4
  &&!placed.some(q=>Math.hypot(q.x-x,q.y-y)<radius*2+8)
  &&!(userBox&&x+radius+8>userBox.x&&x-radius-8<userBox.x+userBox.w&&y+radius+8>userBox.y&&y-radius-8<userBox.y+userBox.h);
 for(const p of points){let spot=null;
  for(let distance=0;distance<=size&&!spot;distance+=12){const steps=distance?24:1;for(let i=0;i<steps;i++){const angle=i*Math.PI*2/steps,x=p.x+Math.cos(angle)*distance,y=p.y+Math.sin(angle)*distance;if(fits(x,y)){spot={x,y};break;}}}
  // Exhaustive fallback finds clear space rather than putting a face back under YOU.
  if(!spot){let best=Infinity;for(let y=top+radius+4;y<=top+size-radius-4;y+=8)for(let x=left+radius+4;x<=left+size-radius-4;x+=8){const distance=Math.hypot(x-p.x,y-p.y);if(distance<best&&fits(x,y)){spot={x,y};best=distance;}}}
  if(!spot)throw Error('No clear space for share portrait');
  placed.push({...spot,id:p.id});
 }
 return placed;
}
export function drawShareCard(d){
 const canvas=document.createElement('canvas');canvas.width=1600;canvas.height=1100;const g=canvas.getContext('2d');
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const text=(s,x,y,size,color=ink,bold=false,family='Arial',align='left')=>{g.fillStyle=color;g.font=(bold?'bold ':'')+size+'px '+family;g.textAlign=align;g.fillText(String(s),x,y);};
 const line=(x,y,x2,y2,color)=>{g.beginPath();g.strokeStyle=color;g.lineWidth=1.5;g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()};
 const fit=(s,x,y,w,size,color=ink,family='Arial')=>{g.font='bold '+size+'px '+family;while(g.measureText(s).width>w&&size>18){size--;g.font='bold '+size+'px '+family;}text(s,x,y,size,color,true,family)};
 const wrap=(s,w,size)=>{g.font='bold '+size+'px Georgia';let rows=[],row='';for(const word of s.split(' ')){if(row&&g.measureText(row+' '+word).width>w){rows.push(row);row=word;}else row+=(row?' ':'')+word;}if(row)rows.push(row);return rows;};
 rect(0,0,1600,1100,'#fff9e9');rect(0,0,1600,14,red);
 text('MY CHINA POLICY COMPASS',60,65,24,red,true);const family=d.classification?.family;const color=d.families?.[family]?.color||muted;
 text((d.families?.[family]?.name||'POLICY PROFILE').toUpperCase(),60,120,23,color,true);
 let name=d.classification?.name||'Incomplete profile',size=65,rows=wrap(name,510,size);while(rows.length>2&&size>32){size-=2;rows=wrap(name,510,size);}rows.forEach((r,i)=>fit(r,60,190+i*(size+5),510,size,ink,'Georgia'));
 line(60,280,570,280,'#d7c6aa');text('CLOSEST MATCH',60,320,21,muted,true);
 if(d.first){fit(d.first.name,60,380,510,52);text(d.first.match.percent+'% similarity',60,435,40,color,true);}
 else{text('Not enough answers for comparison',60,380,27,muted,true);}
 if(d.last){line(60,470,570,470,'#d7c6aa');text('FURTHEST PROFILE',60,510,21,muted,true);fit(d.last.name,60,570,510,52);text(d.last.match.percent+'% similarity',60,625,40,muted,true);}
 const L=650,T=105,S=850;
 for(const [x,y,col] of [[0,0,'#fff2bf'],[S/2,0,'#deebfb'],[0,S/2,'#f8dddd'],[S/2,S/2,'#e0eedf']])rect(L+x,T+y,S/2,S/2,col);
 for(let i=0;i<=10;i++){line(L+i*S/10,T,L+i*S/10,T+S,i===5?'#8f7e6b':'#d9d0c4');line(L,T+i*S/10,L+S,T+i*S/10,i===5?'#8f7e6b':'#d9d0c4');}
 text('PROTECTIONIST',L+S/2,T-13,17,muted,true,'Arial','center');text('GLOBALIST',L+S/2,T+S+23,17,muted,true,'Arial','center');
 g.save();g.translate(L-15,T+S/2);g.rotate(-Math.PI/2);text('DOVISH',0,0,17,muted,true,'Arial','center');g.restore();g.save();g.translate(L+S+24,T+S/2);g.rotate(Math.PI/2);text('HAWKISH',0,0,17,muted,true,'Arial','center');g.restore();
 const px=v=>L+S*(.5+.43*v/100),py=v=>T+S*(.5-.43*v/100);
 const points=(d.figures||[]).filter(f=>Number.isFinite(f.scores.security?.value)&&Number.isFinite(f.scores.economy?.value)).map(f=>({id:f.id,name:f.name,x:px(f.scores.security.value),y:py(f.scores.economy.value)})).sort((a,b)=>Number(b.id===d.first?.id)-Number(a.id===d.first?.id));
 const radius=28,userX=px(d.scores.security?.value),userY=py(d.scores.economy?.value);
 g.font='bold 20px Arial';const labelWidth=g.measureText('YOU').width;
 const userLabelLeft=userX+24+labelWidth+8>L+S-4;
 const hasUser=Number.isFinite(d.scores.security?.value)&&Number.isFinite(d.scores.economy?.value);
 const userBox=hasUser?{x:userX-(userLabelLeft?32+labelWidth:23),y:userY-23,w:55+labelWidth,h:46}:null;
 const positions=layoutSharePortraits(points,{left:L,top:T,size:S,radius:radius+3,userBox});
 // Draw connectors beneath every portrait, never across a face.
 points.forEach((p,i)=>{const spot=positions[i];if(Math.hypot(spot.x-p.x,spot.y-p.y)>3){line(p.x,p.y,spot.x,spot.y,'#998a79');g.beginPath();g.arc(p.x,p.y,3,0,Math.PI*2);g.fillStyle=muted;g.fill();}});
 if(hasUser){const x=userX,y=userY;rect(userLabelLeft?x-32-labelWidth:x+16,y-17,labelWidth+16,34,'#fffdf8');g.beginPath();g.arc(x,y,19,0,Math.PI*2);g.fillStyle='#fffdf8';g.fill();g.beginPath();g.arc(x,y,11,0,Math.PI*2);g.fillStyle=ink;g.fill();text('YOU',userLabelLeft?x-24:x+24,y+6,20,ink,true,'Arial',userLabelLeft?'right':'left');}
 for(let i=0;i<points.length;i++){const p=points[i],spot=positions[i];
 g.beginPath();g.arc(spot.x,spot.y,radius+3,0,Math.PI*2);g.fillStyle='#fffdf8';g.fill();
 if(p.id===d.first?.id){g.beginPath();g.arc(spot.x,spot.y,radius+3,0,Math.PI*2);g.strokeStyle=red;g.lineWidth=3;g.stroke();}
 const portrait=d.portraitImages?.[p.id];
 if(portrait){const width=portrait.naturalWidth||portrait.width,height=portrait.naturalHeight||portrait.height,scale=Math.max(radius*2/width,radius*2/height);g.save();g.beginPath();g.arc(spot.x,spot.y,radius,0,Math.PI*2);g.clip();g.drawImage(portrait,spot.x-width*scale/2,spot.y-height*scale/2,width*scale,height*scale);g.restore();}
 else{text(p.name.split(' ').map(w=>w[0]).slice(0,2).join(''),spot.x,spot.y+7,19,muted,true,'Arial','center');}
 }

 const module=3,qrSize=appQR.length*module,qx=60,qy=800;
 rect(qx,qy,qrSize,qrSize,'#ffffff');
 appQR.forEach((row,y)=>{for(let x=0;x<row.length;x++)if(row[x]==='1')rect(qx+x*module,qy+y*module,module,module,'#000000');});
 text('WHERE DO YOU STAND ON CHINA?',60,740,24,red,true);
 text(homepage.replace('https://',''),60,775,21,ink);
 return canvas;
}
const sharePortraitCache=new Map();
function loadSharePortrait(src){
 if(!src)return Promise.resolve(null);
 if(sharePortraitCache.has(src))return sharePortraitCache.get(src);
 const pending=new Promise(resolve=>{const img=new Image();const finish=value=>{clearTimeout(timer);img.onload=img.onerror=null;resolve(value);};const timer=setTimeout(()=>finish(null),10000);img.onload=async()=>{try{if(typeof img.decode==='function')await img.decode();if(!img.naturalWidth||!img.naturalHeight)throw Error('Empty portrait');const tile=document.createElement('canvas');tile.width=160;tile.height=160;const ctx=tile.getContext('2d'),side=Math.min(img.naturalWidth,img.naturalHeight);ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,160,160);finish(tile);}catch{finish(null);}};img.onerror=()=>finish(null);img.src=src;});
 sharePortraitCache.set(src,pending);
 pending.then(image=>{if(!image&&sharePortraitCache.get(src)===pending)sharePortraitCache.delete(src);});
 return pending;
}
export async function prepareShareCard(d){try{
 const entries=await Promise.all((d.figures||[]).map(async f=>{const src=d.portraitSources?.[f.id]?.src;let image=await loadSharePortrait(src);if(!image)image=await loadSharePortrait(src);return [f.id,image];}));
 if(entries.some(([,image])=>!image))return null;
 const portraitImages=Object.fromEntries(entries);
 return await new Promise(resolve=>drawShareCard({...d,portraitImages}).toBlob(blob=>resolve(blob?new File([blob],'my-china-policy-compass.png',{type:'image/png'}):null),'image/png'));
 }catch{return null;}}
function canShareImage(file){try{return typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&navigator.canShare({files:[file]});}catch{return false;}}
function showImageActions(file,toast){
 document.querySelector('.share-image-dialog')?.close();
 const dialog=document.createElement('dialog');dialog.className='share-image-dialog';dialog.setAttribute('aria-labelledby','share-image-title');
 const native=canShareImage(file),canCopy=typeof ClipboardItem!=='undefined'&&typeof navigator.clipboard?.write==='function';
 dialog.innerHTML=`<h2 id="share-image-title">Share your result</h2><p>${native?'Choose an app or contact, or save the image.':'Save the image to attach in Messages or another app.'}</p><div class="share-image-actions">${native?'<button class="button primary" data-share>Share image…</button>':''}${canCopy?'<button class="button secondary" data-copy>Copy image</button>':''}<button class="button secondary" data-save>Save image</button><button class="button secondary" data-close>Cancel</button></div><p class="small muted" data-status role="status"></p>`;
 document.body.append(dialog);
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 dialog.querySelector('[data-close]').onclick=()=>dialog.close();
 dialog.querySelector('[data-share]')?.addEventListener('click',async()=>{try{await navigator.share({files:[file]});dialog.close();}catch(e){if(e.name!=='AbortError')dialog.querySelector('[data-status]').textContent='Sharing is unavailable here. You can save the image instead.';}});
 dialog.querySelector('[data-copy]')?.addEventListener('click',async()=>{try{await navigator.clipboard.write([new ClipboardItem({[file.type]:file})]);toast('Image copied. Paste it into your message.');dialog.close();}catch{dialog.querySelector('[data-status]').textContent='Could not copy the image. You can save it instead.';}});
 dialog.querySelector('[data-save]').onclick=()=>{const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);dialog.close();toast('Image saved for sharing.');};
 dialog.showModal();
}
// The image is prepared before the click, preserving the gesture required by mobile sharing.
export async function shareCard(file,toast){
 if(!file){toast('Unable to create image. Please try again.');return;}
 if(canShareImage(file)){try{await navigator.share({files:[file]});return;}catch(e){if(e.name==='AbortError')return;}}
 showImageActions(file,toast);
}

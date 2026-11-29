import test from 'node:test';
import assert from 'node:assert/strict';
import {layoutSharePortraits} from './result-sharing.js';
import {figures} from './figures.js';
import {selectMapFigures} from './figure-selection.js';

test('all prominent portraits stay clear of YOU throughout the map',()=>{
 const left=650,top=105,size=850,radius=31,labelWidth=55;
 const px=v=>left+size*(.5+.43*v/100),py=v=>top+size*(.5-.43*v/100);
 const roster=selectMapFigures(figures,'prominent','all');
 const points=roster.map(f=>({id:f.id,x:px(f.scores.security.value),y:py(f.scores.economy.value)}));
 const positions=[];for(let x=-100;x<=100;x+=5)for(let y=-100;y<=100;y+=5)positions.push([px(x),py(y)]);
 positions.push(...points.map(p=>[p.x,p.y]));
 for(const [x,y] of positions){
  const labelLeft=x+24+labelWidth+8>left+size-4;
  const userBox={x:x-(labelLeft?32+labelWidth:23),y:y-23,w:55+labelWidth,h:46};
  const placed=layoutSharePortraits(points,{left,top,size,radius,userBox});
  assert.equal(placed.length,16);assert.equal(new Set(placed.map(p=>p.id)).size,16);
  for(const [i,p] of placed.entries()){
   assert(p.x-radius>=left+4&&p.x+radius<=left+size-4&&p.y-radius>=top+4&&p.y+radius<=top+size-4,'portrait stays within map');
   assert(!(p.x+radius+8>userBox.x&&p.x-radius-8<userBox.x+userBox.w&&p.y+radius+8>userBox.y&&p.y-radius-8<userBox.y+userBox.h),'portrait clears YOU');
   for(const q of placed.slice(i+1))assert(Math.hypot(p.x-q.x,p.y-q.y)>=radius*2+8,'portrait borders do not overlap');
  }
 }
 assert.equal(positions.length,1697);
});

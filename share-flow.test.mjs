import test from 'node:test';
import assert from 'node:assert/strict';
import {shareCard} from './result-sharing.js';
const file=new File(['image'],'result.png',{type:'image/png'});
function setNavigator(value){Object.defineProperty(globalThis,'navigator',{value,configurable:true});}

test('native file sharing starts in the click turn, with no appended link',async()=>{
 let called=false,payload;
 setNavigator({canShare:data=>data.files[0]===file,share:data=>{called=true;payload=data;return Promise.resolve();}});
 globalThis.document={createElement(){throw Error('No download or dialog expected');}};
 const pending=shareCard(file,()=>{});
 assert(called,'must invoke native sharing before yielding the user gesture');
 await pending;assert.deepEqual(payload,{files:[file]});
});

test('cancelling native sharing does not trigger a download',async()=>{
 setNavigator({canShare:()=>true,share:()=>Promise.reject(Object.assign(new Error(),{name:'AbortError'}))});
 globalThis.document={createElement(){throw Error('Cancellation must not open a fallback');}};
 await shareCard(file,()=>assert.fail('Cancellation should be silent'));
});

test('unsupported or failed native sharing prompts instead of downloading',async()=>{
 for(const supported of [false,true]){
  let shown=false;
  const controls=new Map();
  const dialog={setAttribute(){},addEventListener(){},querySelector(selector){if(!controls.has(selector))controls.set(selector,{addEventListener(){}});return controls.get(selector);},showModal(){shown=true;}};
  globalThis.document={querySelector:()=>null,body:{append(){}},createElement(tag){assert.equal(tag,'dialog','never create a download link until Save is clicked');return dialog;}};
  setNavigator({canShare:()=>supported,share:()=>Promise.reject(Object.assign(new Error(),{name:'NotAllowedError'}))});
  await shareCard(file,()=>{});assert(shown);assert(dialog.innerHTML.includes('Save image'));assert.equal(typeof controls.get('[data-save]').onclick,'function');
 }
});

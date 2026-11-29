import test from 'node:test';
import assert from 'node:assert/strict';
import {questions,axes,questionsForMode} from './questions.js';
import {score} from './scoring.js';
const signs={"s":[1,-1,1,-1,1,1,-1,1,-1,1],"o":[1,-1,-1,1,1,-1,-1,1,-1,-1],"e":[1,-1,1,-1,1,-1,1,1,1,-1],"t":[1,-1,1,-1,1,-1,1,-1,1,-1],"v":[1,-1,1,-1,1,1,1,-1,1,1],"d":[-1,-1,-1,1,1,-1,1,1,-1,-1],"r":[1,-1,1,-1,1,-1,-1,1,-1,1],"c":[1,-1,-1,-1,-1,-1,-1,1,-1,1],"p":[1,1,1,1,-1,1,1,-1,-1,1]};
for(const q of questions)test('direction '+q.id,()=>{assert.equal(Math.sign(q.weights[q.primaryAxis]),signs[q.id[0]][Number(q.id.slice(1))-1]);for(const a of axes){const w=q.weights[a.id]||0;assert.equal(score({[q.id]:2},[q])[a.id].value,w?100*Math.sign(w):null);assert.equal(score({[q.id]:-2},[q])[a.id].value,w?-100*Math.sign(w):null);assert.equal(score({[q.id]:null},[q])[a.id].value,null);assert.equal(score({[q.id]:0},[q])[a.id].value,w?0:null);}});
for(const mode of [50,90])test('monotonicity '+mode,()=>{const set=questionsForMode(mode),baseline=Object.fromEntries(set.map(q=>[q.id,0]));for(const q of set)for(const a of axes){const w=q.weights[a.id]||0;const low=score({...baseline,[q.id]:-2},set)[a.id].value,high=score({...baseline,[q.id]:2},set)[a.id].value;assert.equal(Math.sign(high-low),Math.sign(w));}});

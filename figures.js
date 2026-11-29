import {additionalProfiles} from './additional-profiles.js?v=11';
export {archivedFigures} from './archived-profiles.js?v=11';
import {questions,axes} from './questions.js?v=29';
import {sources,auditedProfiles,excludedProfiles as earlierExcluded} from './evidence.js?v=11';
import {axisEstimates,estimateSources} from './axis-estimates.js?v=36';
export const excludedProfiles=earlierExcluded.filter(p=>!axisEstimates[p.id]);
const contextSources={...sources,...estimateSources};
const roster=[...auditedProfiles,...earlierExcluded,...additionalProfiles].filter(p=>axisEstimates[p.id]).sort((a,b)=>Number(a.id.split('-')[1])-Number(b.id.split('-')[1]));
export const figures=roster.map(p=>{
 const records=Object.fromEntries(Object.entries(p.records||{}).filter(([id])=>!["v5","d1","t4","v1","d8","d9","c10","c9","d7","p3","r6","r8"].includes(id))),estimate=axisEstimates[p.id],keys=[...new Set([...Object.values(records).flatMap(r=>r.sourceIds),...estimate.sourceIds])];
 return {...p,categories:estimate.categories,records,answers:Object.fromEntries(questions.map(q=>[q.id,records[q.id]?.value??null])),
 answerConfidence:Object.fromEntries(questions.map(q=>[q.id,records[q.id]?'Sourced estimate':'Unknown'])),
 scores:Object.fromEntries(axes.map((a,i)=>[a.id,{value:estimate.values[i],coverage:100,estimated:true,confidence:{H:'Higher',M:'Medium',L:'Lower'}[estimate.confidence[i]],reason:estimate.reasons[i]}])),
 sources:keys.map(k=>({...contextSources[k],id:k})),reviewed:'2026-11-29',
 note:'Axis positions are editorial estimates of broad policy orientation. Exact numbers are a calibration aid, not measured beliefs.',
 basis:`${Object.keys(records).length} question-specific estimates are preserved separately. They do not generate these axis positions. Confidence varies by dimension; inspect the rationale below. Context sources inform the broad portrait, not every numeric placement.`};
});

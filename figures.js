import {questions} from './questions.js';
import {sources,auditedProfiles,excludedProfiles} from './evidence.js';
export {excludedProfiles};
export const figures=auditedProfiles.map(p=>{
 const records=p.records,keys=[...new Set(Object.values(records).flatMap(r=>r.sourceIds))];
 return {...p,answers:Object.fromEntries(questions.map(q=>[q.id,records[q.id]?.value??null])),
 answerConfidence:Object.fromEntries(questions.map(q=>[q.id,records[q.id]?'Sourced estimate':'Unknown'])),
 sources:keys.map(k=>({...sources[k],id:k})),reviewed:'2026-11-29',confidence:'Evidence varies',
 note:`${Object.keys(records).length} of 90 questions have sourced editorial estimates. Other answers are deliberately unknown. Source dates describe the evidence, not a guarantee of current views.`,
 basis:'No figure took this quiz. Every numeric response is an editorial interpretation of the linked evidence. Public rhetoric may differ from private beliefs or conduct. Limited profiles are excluded from headline rankings and map placements when coverage is insufficient.'};
});

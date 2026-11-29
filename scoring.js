import {axes,questions} from './questions.js?v=19';
export function score(answers,questionSet=questions){
 const out={};
 for(const axis of axes){let sum=0,den=0,possible=0;for(const q of questionSet){const w=q.weights[axis.id]||0;possible+=Math.abs(w);const a=answers[q.id];if(Number.isInteger(a)&&a>=-2&&a<=2){sum+=a*w;den+=2*Math.abs(w);}}
 out[axis.id]={value:den?Math.round(sum/den*100):null,coverage:possible?Math.round(den/(2*possible)*100):0};}return out;
}
export const families={green:{name:'Engagement Globalists',color:'#b44343',description:'Preserve integration and seek accommodation with China.'},blue:{name:'Competitive Globalists',color:'#38794e',description:'Compete strategically while preserving economic integration.'},orange:{name:'Economic Nationalists',color:'#a68512',description:'Prioritize economic independence while limiting security confrontation.'},red:{name:'Security Hawks',color:'#366caa',description:'Combine strategic containment with economic separation.'},gray:{name:'Mixed Center',color:'#727779',description:'Near the middle of the security and economic axes; other views may be strong.'}};
export const subtypes={
 green:[['Engagement Pragmatist','Favors strategic restraint and economic integration; other policy preferences can differ.'],['Cooperative Internationalist','Institutions, diplomacy, and cooperation on shared problems.'],['Multipolar Accommodationist','Accommodation of multiple centers of power and different political systems.']],
 blue:[['Technology-focused Competitor','Preserve US technological leadership alongside broader commerce.'],['Competitive Realist','Balance Chinese power while maintaining workable economic ties.'],['Liberal Internationalist','Alliances, democratic values, and a broadly open economic order.']],
 orange:[['Industrial Nationalist','Rebuild domestic industry without seeking general strategic confrontation.'],['Economic Sovereigntist','Reduce dependencies and preserve national policy autonomy.'],['Transactional Nationalist','Use economic pressure to negotiate concrete national gains.']],
 red:[['Security-first Hawk','Favor containment and economic restriction without a dominant secondary approach.'],['Rights-focused Hawk','Combine containment and economic restriction with pressure over rights and democracy.'],['Primacy Hawk','Combine containment and economic restriction with a strong preference for US-led order.'],['Transactional Hawk','Combine containment and economic restriction with bargaining and conditional engagement.'],['Diplomatic Hawk','Combine containment and economic restriction with continuing talks and institutional cooperation.']],
 gray:[['Mixed-position Centrist','Near the map center on security and economics. This does not imply neutrality on other dimensions.']]
};
export function classify(s){const x=s.security.value,y=s.economy.value;if(x===null||y===null||s.security.coverage<15||s.economy.coverage<15)return null;let family=x<0?(y<0?'green':'orange'):(y<0?'blue':'red');if(s.security.coverage<30||s.economy.coverage<30)return {family,name:families[family].name,description:'Tentative family: fewer than 30% of the available weights are evidenced on a main axis.',provisional:true};const required=['order','values','diplomacy','technology'];if(required.some(k=>s[k].coverage<30))return {family,name:families[family].name,description:'The main axes support this family; there is too little secondary-axis evidence for a subtype.',provisional:true};const v=k=>s[k].value;let i=0;
 if(family==='green')i=v('order')<-60&&v('values')<-45?2:v('diplomacy')<-30?1:0;
 if(family==='blue')i=v('values')>65?2:v('technology')>45?0:1;
 if(family==='orange')i=v('diplomacy')>30?2:v('order')<0?1:0;
 if(family==='red')i=v('values')>65?1:v('diplomacy')>30?3:v('diplomacy')<-30?4:v('order')>55?2:0;
 return {family,name:subtypes[family][i][0],description:subtypes[family][i][1]};}
export function similarity(a,b){const common=axes.filter(x=>a[x.id].value!==null&&b[x.id].value!==null&&a[x.id].coverage>=35&&b[x.id].coverage>=35);if(common.length<4)return null;let distance=Math.sqrt(common.reduce((sum,x)=>sum+(a[x.id].value-b[x.id].value)**2,0)/common.length);return {percent:Math.round(100-distance/2),dimensions:common.length};}
export function validAnswers(input){const clean={};if(!input||typeof input!=='object')return clean;for(const q of questions){const v=input[q.id];if(v===null||(Number.isInteger(v)&&v>=-2&&v<=2))clean[q.id]=v;}return clean;}

export function agreement(user,figure,questionSet=questions){
 const compared=questionSet.filter(q=>Number.isInteger(user[q.id])&&Number.isInteger(figure[q.id]));
 if(!compared.length)return null;
 const distance=compared.reduce((sum,q)=>sum+Math.abs(user[q.id]-figure[q.id]),0);
 const raw=100*(1-distance/(4*compared.length));
 const dimensions=new Set(compared.map(q=>q.primaryAxis)).size;const answered=questionSet.filter(q=>Number.isInteger(user[q.id])).length;return {percent:Math.round(raw),raw,compared:compared.length,dimensions,coverage:Math.round(100*compared.length/answered),eligible:compared.length>=10&&dimensions>=4,exact:compared.filter(q=>user[q.id]===figure[q.id]).length};
}
export function rankFigures(user,figures,questionSet=questions){
 return figures.map(f=>({...f,match:agreement(user,f.answers,questionSet)})).filter(f=>f.match?.eligible).sort((a,b)=>b.match.raw-a.match.raw||a.name.localeCompare(b.name)).map((f,i,list)=>({...f,rank:list.findIndex(x=>x.match.raw===f.match.raw)+1}));
}

// Axis estimates are a separate comparison layer; they never fill answer cells.
export function rankAxisProfiles(userScores,profiles){
 const usable=axes.filter(a=>Number.isFinite(userScores[a.id]?.value)&&userScores[a.id].coverage>=35);
 if(usable.length<4)return [];
 const list=profiles.map(f=>{const raw=100-usable.reduce((sum,a)=>sum+Math.abs(userScores[a.id].value-f.scores[a.id].value),0)/(2*usable.length);return {...f,match:{raw,percent:Math.round(raw),dimensions:usable.length,kind:'axis'}};}).sort((a,b)=>b.match.raw-a.match.raw||a.name.localeCompare(b.name));
 return list.map((f,i)=>({...f,rank:list.findIndex(x=>Math.abs(x.match.raw-f.match.raw)<1e-9)+1}));
}
export function questionMatches(answers,figures,qid,limit=3){
 const value=answers[qid];if(!Number.isInteger(value))return [];
 return figures.filter(f=>f.records[qid]&&f.records[qid].value===value).slice(0,limit);
}

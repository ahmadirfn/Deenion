import type { AcceptedAnswer, Question } from '../data/questions.js';

export type AnswerMatch=AcceptedAnswer&{matchedVia:'exact'|'fuzzy'|'llm'};

export function normalizeAnswer(value:string):string{
 let normalized=value.toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}\s-]/gu,' ').replace(/[\s-]+/g,' ').trim();
 let previous='';
 while(previous!==normalized){previous=normalized;normalized=normalized.replace(/^(?:surah|surat|the|prophet|nabi|imam|al|ar|as)\s+/,'').trim()}
 return normalized.replace(/\s+/g,'');
}

function levenshtein(left:string,right:string):number{
 if(Math.abs(left.length-right.length)>2)return 3;
 let previous=Array.from({length:right.length+1},(_,i)=>i);
 for(let i=1;i<=left.length;i++){const row=[i];for(let j=1;j<=right.length;j++)row[j]=Math.min(row[j-1]!+1,previous[j]!+1,previous[j-1]!+(left[i-1]===right[j-1]?0:1));if(Math.min(...row)>2)return 3;previous=row}
 return previous[right.length]!;
}

export function matchAnswer(value:string,question:Question):AnswerMatch|undefined{
 const normalized=normalizeAnswer(value);if(!normalized)return undefined;
 for(const item of question.answers)if([item.answer,...item.aliases].some(option=>normalizeAnswer(option)===normalized))return{...item,matchedVia:'exact'};
 if(normalized.length<=3)return undefined;
 let best:AnswerMatch|undefined,bestDistance=Infinity,tied=false;
 for(const item of question.answers)for(const option of [item.answer,...item.aliases]){const candidate=normalizeAnswer(option),limit=Math.max(candidate.length,normalized.length)<=5?1:2,distance=levenshtein(normalized,candidate);if(distance>limit)continue;if(distance<bestDistance){best={...item,matchedVia:'fuzzy'};bestDistance=distance;tied=false}else if(distance===bestDistance&&best?.answer!==item.answer)tied=true}
 return tied?undefined:best;
}

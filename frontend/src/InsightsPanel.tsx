import { BookOpen, ChevronDown, Sparkles } from 'lucide-react';

export type Insight={answer:string;rarity:string;points:number;insight:string;featured:boolean;matched:boolean;submittedAnswer?:string;autoCorrected?:boolean};
const label=(rarity:string)=>rarity.replaceAll('_',' ');

export default function InsightsPanel({insights}:{insights:Insight[]}){
 if(!insights.length)return null;
 const featured=insights.find(item=>item.featured)||insights[0];
 const matched=insights.find(item=>item.matched&&item.answer!==featured.answer);
 const others=insights.filter(item=>!item.featured&&!item.matched).slice(0,3);
 return <section className="insights-panel"><div className="insights-heading"><span><BookOpen size={15}/> DID YOU KNOW?</span><small>LEARN MORE</small></div><article className={`insight-feature ${featured.rarity==='ONE_IN_A_MILLION'?'one-in-a-million':''}`}><div className="insight-feature-top"><span className="insight-feature-label"><Sparkles size={12}/>{featured.rarity==='ONE_IN_A_MILLION'?'ONE IN A MILLION PICK':'TOP RARITY PICK'}</span><span className={`tier-badge ${featured.rarity.toLowerCase()}`}>{label(featured.rarity)} · +{featured.points}</span></div><h3>{featured.answer}</h3><p>{featured.insight}</p></article>{matched&&<article className="insight-matched"><div><span>YOUR ANSWER</span><strong>{matched.submittedAnswer||matched.answer}{matched.submittedAnswer&&matched.submittedAnswer!==matched.answer?` → ${matched.answer}`:''}</strong><small>{matched.autoCorrected?'Auto-corrected and accepted':`Accepted · +${matched.points} points`}</small></div><p>{matched.insight}</p></article>}{others.length>0&&<div className="insight-picks">{others.map(item=><details className="insight-item" key={`${item.answer}-${item.rarity}`}><summary><span>{item.answer}<small>{label(item.rarity)} · +{item.points}</small></span><ChevronDown size={15}/></summary><p>{item.insight}</p></details>)}</div>}</section>
}

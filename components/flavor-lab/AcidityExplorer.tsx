"use client";
import { useState, useId } from 'react';
import { serif } from '@/lib/fonts';
export default function AcidityExplorer(){
 const [a,setA]=useState(3); const [b,setB]=useState(5); const id=useId();
 const ratio=10**(b-a);
 return <section className="my-10 overflow-hidden border border-[#A77B35]/30">
 <header className="bg-[#181916] p-8 text-center text-[#F4EFE5]"><p className="text-xs uppercase tracking-widest text-[#C5A36B]">Flavor Lab / Interactive Science</p><h3 className={`${serif.className} mt-3 text-4xl`}>Compare two pH values</h3></header>
 <div className="space-y-6 p-6 md:p-10">{[{name:'Sample A',value:a,set:setA},{name:'Sample B',value:b,set:setB}].map((s,i)=><div key={s.name}><label htmlFor={`${id}-${i}`} className="flex justify-between text-[#2B2622]">{s.name}<strong>{s.value.toFixed(1)}</strong></label><input id={`${id}-${i}`} type="range" min={2} max={7} step={0.1} value={s.value} onChange={e=>s.set(Number(e.target.value))} className="w-full accent-[#A77B35]"/><div className="flex justify-between text-xs"><span>2 · acidic</span><span>7 · neutral at 25°C</span></div></div>)}
 <div aria-live="polite" className="bg-[#EAE2D4] p-6 text-center"><p className="text-sm">Hydrogen ion activity: A / B</p><p className={`${serif.className} text-5xl text-[#A77B35]`}>{ratio.toLocaleString('en-US',{maximumSignificantDigits:4})}×</p><p className="text-sm">10 raised to (pH B − pH A)</p></div>
 <button type="button" onClick={()=>{setA(3);setB(5)}} className="border border-[#A77B35] px-5 py-2 text-[#A77B35] transition-colors hover:bg-[#A77B35] hover:text-[#181916]">Reset comparison</button><p className="text-xs">This is a mathematical activity ratio, not a prediction of sourness, acid dosage or food safety.</p></div></section>
}

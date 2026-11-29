"use client";
import { useState } from 'react';
import { serif } from '@/lib/fonts';
export default function ReductionCalculator(){
 const [initial,setInitial]=useState(500);
 const [remaining,setRemaining]=useState(25);
 const final=initial*remaining/100;
 return <figure className="my-10 border border-[#A77B35]/30">
 <header className="bg-[#181916] p-7 text-[#F4EFE5]"><p className="text-xs uppercase tracking-widest text-[#C5A36B]">Flavor Lab / Interactive Science</p><h3 className={`${serif.className} mt-3 text-3xl`}>The Mathematics of Reduction</h3></header>
 <div className="space-y-6 p-6 md:p-9">
 <label className="block">Starting volume: <strong>{initial} mL</strong><input className="mt-3 block w-full accent-[#A77B35]" type="range" min={100} max={2000} step={50} value={initial} onChange={e=>setInitial(Number(e.target.value))}/></label>
 <label className="block">Volume remaining: <strong>{remaining}%</strong><input className="mt-3 block w-full accent-[#A77B35]" type="range" min={10} max={100} step={5} value={remaining} onChange={e=>setRemaining(Number(e.target.value))}/></label>
 <div className="h-8 bg-[#EAE2D4]" role="img" aria-label={`${remaining} percent volume remaining`}><div className="h-full bg-[#A77B35] transition-all" style={{width:`${remaining}%`}}/></div>
 <div aria-live="polite" className="grid gap-3 sm:grid-cols-2">{[['Final volume',`${final.toFixed(1)} mL`],['Concentration factor',`${(100/remaining).toFixed(2)}×`],['Volume lost',`${(initial-final).toFixed(1)} mL`],['Volume remaining',`${remaining}%`]].map(([label,value])=><div key={label} className="bg-[#EAE2D4] p-4 text-center"><p className="text-xs">{label}</p><p className={`${serif.className} text-3xl text-[#2B2622]`}>{value}</p></div>)}</div>
 <p className="text-center font-mono text-sm">C₂ / C₁ = V₁ / V₂</p><button type="button" onClick={()=>{setInitial(500);setRemaining(25)}} className="border border-[#A77B35] px-5 py-2 text-sm text-[#2B2622] transition-colors hover:bg-[#A77B35] hover:text-white">Reset calculation</button>
 <figcaption className="text-xs">Idealized model for a conserved nonvolatile solute. Not a prediction of viscosity, alcohol retention or actual flavor intensity.</figcaption></div></figure>
}

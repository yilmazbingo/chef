"use client";

import { useState } from "react";
import { FlaskConical } from "lucide-react";
import { serif } from "@/lib/fonts";

export default function BoilingPointCalculator() {
  const [salt, setSalt] = useState(10);

  const molarMass = 58.44;
  const vanTHoffFactor = 2;
  const boilingConstant = 0.512;

  const molality = salt / molarMass;

  const deltaC = vanTHoffFactor * boilingConstant * molality;

  const deltaF = deltaC * 1.8;

  const boilingC = 100 + deltaC;
  const boilingF = 212 + deltaF;

  return (
    <figure className="my-12 overflow-hidden border border-[#A77B35]/30">
      <div className="bg-[#181916] px-6 py-9 text-center">
        <FlaskConical
          size={32}
          strokeWidth={1.3}
          className="mx-auto mb-5 text-[#C5A36B]"
        />

        <p className="text-xs uppercase tracking-[0.2em] text-[#C5A36B]">
          Flavor Lab / Interactive Science
        </p>

        <h3 className={`${serif.className} mt-4 text-4xl text-[#F4EFE5]`}>
          Boiling Point Elevation
        </h3>

        <p className="mt-4 text-sm text-[#BEBAB1]">
          Explore how dissolved salt influences the boiling temperature of
          water.
        </p>
      </div>

      <div className="p-6 md:p-10">
        <div className="mb-5 flex items-center justify-between gap-4">
          <label
            htmlFor="salt-concentration"
            className="text-sm text-[#625C54]"
          >
            Salt per kilogram of water
          </label>

          <span className={`${serif.className} text-3xl text-[#A77B35]`}>
            {salt} g
          </span>
        </div>

        <input
          id="salt-concentration"
          type="range"
          min={0}
          max={100}
          step={1}
          value={salt}
          onChange={(event) => setSalt(Number(event.target.value))}
          className="w-full cursor-pointer accent-[#A77B35]"
        />

        <div className="mt-3 flex justify-between text-xs text-[#625C54]">
          <span>0 g</span>
          <span>50 g</span>
          <span>100 g</span>
        </div>

        <div aria-live="polite" className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="bg-[#EAE2D4] p-6 text-center">
            <p className="text-xs uppercase tracking-wider text-[#625C54]">
              Boiling Temperature
            </p>

            <p
              className={`${serif.className} mt-4 text-4xl text-[#A77B35] md:text-5xl`}
            >
              {boilingF.toFixed(2)}°F
            </p>

            <p className="mt-2 text-sm text-[#625C54]">
              {boilingC.toFixed(2)}°C
            </p>
          </div>

          <div className="bg-[#EAE2D4] p-6 text-center">
            <p className="text-xs uppercase tracking-wider text-[#625C54]">
              Temperature Increase
            </p>

            <p
              className={`${serif.className} mt-4 text-4xl text-[#A77B35] md:text-5xl`}
            >
              +{deltaF.toFixed(2)}°F
            </p>

            <p className="mt-2 text-sm text-[#625C54]">
              +{deltaC.toFixed(2)}°C
            </p>
          </div>
        </div>

        <div className="mt-8 border border-[#A77B35]/20 p-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#A77B35]">
            Live Scientific Calculation
          </p>

          <p className={`${serif.className} mt-4 text-3xl text-[#2B2622]`}>
            ΔT<sub>b</sub> = iK<sub>b</sub>m
          </p>

          <p className="mt-5 text-sm text-[#625C54]">
            2 × 0.512 × {molality.toFixed(4)}
          </p>

          <p className={`${serif.className} mt-3 text-3xl text-[#A77B35]`}>
            = {deltaC.toFixed(4)}°C
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSalt(10)}
          className="mx-auto mt-6 block border border-[#A77B35]/40 px-5 py-2 text-xs uppercase tracking-wider text-[#A77B35] transition-colors hover:bg-[#A77B35] hover:text-white"
        >
          Reset Calculation
        </button>
      </div>

      <figcaption className="border-t border-[#A77B35]/20 px-6 py-5 text-center text-xs leading-relaxed text-[#625C54]">
        Educational calculation assuming normal atmospheric pressure, ideal
        solution behavior and a van&apos;t Hoff factor of 2. Real sodium
        chloride solutions deviate from this model, especially at higher
        concentrations. Displayed decimal precision does not represent
        experimental measurement accuracy.
      </figcaption>
    </figure>
  );
}

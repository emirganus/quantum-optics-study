"use client";

import { useMemo, useState } from "react";
import {
  dampedAtomInversion,
  dampedCavityMeanN,
  mollowTripletSpectrum,
} from "@/lib/physics/atomField";
import { g2ResonanceFluorescence } from "@/lib/physics/interferometry";
import { MathInline } from "../Math";
import { SourceBadge } from "../SourceBadge";

export function Chapter8Labs() {
  const [n0, setN0] = useState(8);
  const [nTh, setNTh] = useState(1.5);
  const [kappa, setKappa] = useState(1.0);

  const { cavPath, atomPath, wSteady } = useMemo(() => {
    const cPts: string[] = [];
    const aPts: string[] = [];
    const tMax = 6;
    const maxN = Math.max(10, n0, nTh + 1);
    let ss = -1;
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * tMax;
      const x = 35 + (i / 120) * 485;
      const nVal = dampedCavityMeanN(t, n0, nTh, kappa);
      const yC = 165 - (nVal / maxN) * 135;
      cPts.push(`${x.toFixed(1)},${yC.toFixed(1)}`);

      const { w, wSteadyState } = dampedAtomInversion(t, 1.0, nTh, kappa);
      ss = wSteadyState;
      const yA = 95 - w * 65;
      aPts.push(`${x.toFixed(1)},${yA.toFixed(1)}`);
    }
    return {
      cavPath: `M ${cPts.join(" L ")}`,
      atomPath: `M ${aPts.join(" L ")}`,
      wSteady: ss,
    };
  }, [n0, nTh, kappa]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Interactive Master Equation Thermalization Lab
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Watch a damped cavity mode relax exponentially to the reservoir mean photon number{" "}
            <MathInline tex="\bar{n}_{\text{th}}" /> (S&amp;Z Eq. 8.3.2) and a two-level atom relax
            at rate <MathInline tex="\Gamma(2\bar{n}_{\text{th}} + 1)" /> to{" "}
            <MathInline tex="W_{\text{ss}} = -1/(2\bar{n}_{\text{th}} + 1)" /> (S&amp;Z Eq. 8.2.8).
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <SourceBadge citation={{ book: "SZ", chapter: 8, section: "8.2–8.3", equation: "(8.2.8), (8.3.2)", page: "252, 255" }} />
          <SourceBadge citation={{ book: "Meystre", chapter: 5, section: "5.2", page: "131–141" }} />
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="me-n0">Initial cavity photons n₀</label>
              <span className="font-mono text-indigo-700">{n0}</span>
            </div>
            <input
              id="me-n0"
              type="range"
              min={0}
              max={12}
              step={1}
              value={n0}
              onChange={(e) => setN0(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="me-nth">Reservoir thermal n̄_th</label>
              <span className="font-mono text-indigo-700">{nTh.toFixed(1)}</span>
            </div>
            <input
              id="me-nth"
              type="range"
              min={0}
              max={5}
              step={0.2}
              value={nTh}
              onChange={(e) => setNTh(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="me-k">Damping rate 𝒞 / Γ</label>
              <span className="font-mono text-indigo-700">{kappa.toFixed(1)}</span>
            </div>
            <input
              id="me-k"
              type="range"
              min={0.2}
              max={3.0}
              step={0.1}
              value={kappa}
              onChange={(e) => setKappa(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600"
            />
          </div>

          <div className="space-y-1.5 rounded-lg bg-white p-3 text-xs shadow-xs">
            <div className="flex justify-between">
              <span>Cavity steady state ⟨n⟩_ss:</span>
              <span className="font-mono font-semibold text-indigo-700">{nTh.toFixed(1)}</span>
            </div>
            <div className="flex justify-between">
              <span>Atom steady inversion W_ss:</span>
              <span className="font-mono font-semibold text-emerald-700">
                {wSteady.toFixed(3)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Effective atom decay rate:</span>
              <span className="font-mono font-semibold">
                {(kappa * (2 * nTh + 1)).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-xl bg-slate-950 p-3">
            <svg viewBox="0 0 540 185" className="h-auto w-full">
              <line x1={35} y1={165} x2={520} y2={165} stroke="#475569" />
              <path d={cavPath} fill="none" stroke="#818cf8" strokeWidth={2.4} />
              <text x={42} y={20} fill="#818cf8" fontSize={10}>
                Damped cavity mean photon number ⟨n(t)⟩ → n̄_th = {nTh.toFixed(1)}
              </text>
              <text x={280} y={180} textAnchor="middle" fill="#94a3b8" fontSize={10}>
                Time t
              </text>
            </svg>
          </div>
          <div className="rounded-xl bg-slate-950 p-3">
            <svg viewBox="0 0 540 175" className="h-auto w-full">
              <line x1={35} y1={95} x2={520} y2={95} stroke="#475569" strokeDasharray="4 3" />
              <path d={atomPath} fill="none" stroke="#34d399" strokeWidth={2.4} />
              <text x={42} y={20} fill="#34d399" fontSize={10}>
                Two-level atom inversion W(t) starting at |a⟩ → W_ss = {wSteady.toFixed(2)}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Chapter10Labs() {
  const [omegaR, setOmegaR] = useState(6.0);
  const gamma = 1.0;

  const { specPath, g2Path, peakRatio } = useMemo(() => {
    const sPts: string[] = [];
    const gPts: string[] = [];
    const maxS = mollowTripletSpectrum(0, omegaR, gamma);
    const sideS = mollowTripletSpectrum(omegaR, omegaR, gamma);

    for (let i = 0; i <= 200; i++) {
      const det = -14 + (i / 200) * 28;
      const x = 30 + (i / 200) * 480;
      const y = 165 - (mollowTripletSpectrum(det, omegaR, gamma) / maxS) * 135;
      sPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    for (let i = 0; i <= 140; i++) {
      const tau = (i / 140) * 6;
      const x = 30 + (i / 140) * 480;
      const g2 = g2ResonanceFluorescence(tau, omegaR, gamma);
      const y = 145 - (g2 / 2.1) * 115;
      gPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    return {
      specPath: `M ${sPts.join(" L ")}`,
      g2Path: `M ${gPts.join(" L ")}`,
      peakRatio: maxS / sideS,
    };
  }, [omegaR]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Interactive Mollow Triplet &amp; Dressed-State Fluorescence Lab
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            In the strong-driving regime (<MathInline tex="\Omega_R \gg \Gamma" />), transitions
            between adjacent dressed-state doublets produce three peaks at{" "}
            <MathInline tex="\omega_L, \omega_L \pm \Omega_R" /> with HWHMs{" "}
            <MathInline tex="\Gamma/2" /> and <MathInline tex="3\Gamma/4" /> (height ratio 1 : 3 : 1)
            and antibunched emission <MathInline tex="g^{(2)}(0) = 0" />.
          </p>
        </div>
        <SourceBadge
          citation={{ book: "SZ", chapter: 10, section: "10.2, 10.6", equation: "(10.2.17)–(10.2.18)", page: "297, 305" }}
        />
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="mollow-or">Driving strength Ω_R / Γ</label>
              <span className="font-mono text-indigo-700">{omegaR.toFixed(1)}</span>
            </div>
            <input
              id="mollow-or"
              type="range"
              min={1.5}
              max={11}
              step={0.5}
              value={omegaR}
              onChange={(e) => setOmegaR(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600"
            />
          </div>

          <div className="space-y-1.5 rounded-lg bg-white p-3 text-xs shadow-xs">
            <div className="flex justify-between">
              <span>Sideband positions:</span>
              <span className="font-mono font-semibold text-indigo-700">
                ±{omegaR.toFixed(1)} Γ
              </span>
            </div>
            <div className="flex justify-between">
              <span>Central / Sideband height:</span>
              <span className="font-mono font-semibold text-emerald-700">
                {peakRatio.toFixed(2)} : 1
              </span>
            </div>
            <div className="flex justify-between">
              <span>Central HWHM / Sideband HWHM:</span>
              <span className="font-mono font-semibold">0.50 Γ / 0.75 Γ</span>
            </div>
            <div className="flex justify-between">
              <span>g⁽²⁾(0) antibunching:</span>
              <span className="font-mono font-semibold text-sky-700">0.000</span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-xl bg-slate-950 p-3">
            <svg viewBox="0 0 540 185" className="h-auto w-full">
              <line x1={30} y1={165} x2={510} y2={165} stroke="#475569" />
              <line x1={270} y1={20} x2={270} y2={165} stroke="#334155" strokeDasharray="3 3" />
              <path d={specPath} fill="none" stroke="#c084fc" strokeWidth={2.4} />
              <text x={36} y={18} fill="#c084fc" fontSize={10}>
                Mollow Triplet Inelastic Spectrum S(ω − ω_L)
              </text>
              <text x={270} y={180} textAnchor="middle" fill="#94a3b8" fontSize={10}>
                Detuning (ω − ω_L) / Γ
              </text>
            </svg>
          </div>
          <div className="rounded-xl bg-slate-950 p-3">
            <svg viewBox="0 0 540 165" className="h-auto w-full">
              <line x1={30} y1={145} x2={510} y2={145} stroke="#475569" />
              <line x1={30} y1={90} x2={510} y2={90} stroke="#334155" strokeDasharray="4 3" />
              <path d={g2Path} fill="none" stroke="#38bdf8" strokeWidth={2.2} />
              <text x={36} y={18} fill="#38bdf8" fontSize={10}>
                Single-Atom Antibunching g⁽²⁾(τ) — Rabi oscillations with g⁽²⁾(0) = 0
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

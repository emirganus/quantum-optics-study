"use client";

import { useMemo, useState } from "react";
import {
  g2Coherent,
  g2ResonanceFluorescence,
  g2ThermalLorentzian,
  hongOuMandelCoincidence,
  machZehnderOutputs,
} from "@/lib/physics/interferometry";
import { MathInline } from "../Math";
import { SourceBadge } from "../SourceBadge";

export function Chapter4Labs() {
  return (
    <div className="space-y-8">
      <MachZehnderAndHomLab />
      <G2CorrelationLab />
    </div>
  );
}

function MachZehnderAndHomLab() {
  const [phiDeg, setPhiDeg] = useState(60);
  const [bsR, setBsR] = useState(0.5);
  const [deltaTau, setDeltaTau] = useState(0);

  const phi = (phiDeg * Math.PI) / 180;
  const mzi = machZehnderOutputs(phi, bsR);
  const p11 = hongOuMandelCoincidence(deltaTau, 1.0, bsR);

  const homPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const dt = -3 + (i / 100) * 6;
      const val = hongOuMandelCoincidence(dt, 1.0, bsR);
      const x = 30 + (i / 100) * 460;
      const y = 155 - val * 125;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `M ${pts.join(" L ")}`;
  }, [bsR]);

  const markerX = 30 + ((deltaTau + 3) / 6) * 460;
  const markerY = 155 - p11 * 125;

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      {/* Mach-Zehnder */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900">
            Lab 1A: Mach-Zehnder Single-Photon Interferometer
          </h3>
          <SourceBadge citation={{ book: "GK", chapter: 6, section: "6.2–6.3", page: "137–144" }} />
        </div>
        <p className="mt-1.5 text-xs text-slate-600">
          Vary internal phase <MathInline tex="\phi" /> and beam-splitter reflectivity{" "}
          <MathInline tex="R" />. At <MathInline tex="R = 0.5" />, fringes reach 100% visibility.
        </p>

        <div className="mt-4 space-y-3">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="mzi-phi">Phase shift φ</label>
              <span className="font-mono text-indigo-700">{phiDeg}°</span>
            </div>
            <input
              id="mzi-phi"
              type="range"
              min={0}
              max={360}
              step={5}
              value={phiDeg}
              onChange={(e) => setPhiDeg(Number(e.target.value))}
              className="mt-1 w-full accent-indigo-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="mzi-r">BS Reflectivity R (T = 1 − R)</label>
              <span className="font-mono text-indigo-700">{bsR.toFixed(2)}</span>
            </div>
            <input
              id="mzi-r"
              type="range"
              min={0.1}
              max={0.9}
              step={0.05}
              value={bsR}
              onChange={(e) => setBsR(Number(e.target.value))}
              className="mt-1 w-full accent-indigo-600"
            />
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          <div>
            <div className="flex justify-between text-xs font-medium">
              <span>Detector D₁ probability</span>
              <span className="font-mono text-indigo-700">{(mzi.pD1 * 100).toFixed(1)}%</span>
            </div>
            <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all"
                style={{ width: `${mzi.pD1 * 100}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs font-medium">
              <span>Detector D₂ probability</span>
              <span className="font-mono text-emerald-700">{(mzi.pD2 * 100).toFixed(1)}%</span>
            </div>
            <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${mzi.pD2 * 100}%` }}
              />
            </div>
          </div>
          <div className="text-right text-[11px] text-slate-500">
            Total P(D₁) + P(D₂) = {(mzi.pD1 + mzi.pD2).toFixed(3)}
          </div>
        </div>
      </div>

      {/* Hong-Ou-Mandel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900">
            Lab 1B: Hong-Ou-Mandel Two-Photon Dip
          </h3>
          <SourceBadge citation={{ book: "GK", chapter: 9, section: "9.2", page: "217–219" }} />
        </div>
        <p className="mt-1.5 text-xs text-slate-600">
          When two indistinguishable photons arrive simultaneously (<MathInline tex="\Delta\tau = 0" />)
          at a 50:50 beam splitter, the reflected-reflected and transmitted-transmitted amplitudes
          cancel destructively: <MathInline tex="P_{11}(0) = 0" />!
        </p>

        <div className="mt-3">
          <div className="flex justify-between text-xs font-medium text-slate-800">
            <label htmlFor="hom-dt">Relative arrival delay Δτ / τ_c</label>
            <span className="font-mono text-indigo-700">{deltaTau.toFixed(2)}</span>
          </div>
          <input
            id="hom-dt"
            type="range"
            min={-3}
            max={3}
            step={0.1}
            value={deltaTau}
            onChange={(e) => setDeltaTau(Number(e.target.value))}
            className="mt-1 w-full accent-indigo-600"
          />
        </div>

        <div className="mt-3 rounded-xl bg-slate-950 p-3">
          <svg viewBox="0 0 520 175" className="h-auto w-full">
            <line x1={30} y1={155} x2={490} y2={155} stroke="#475569" strokeWidth={1} />
            <line x1={260} y1={20} x2={260} y2={155} stroke="#334155" strokeDasharray="3 3" />
            <path d={homPath} fill="none" stroke="#38bdf8" strokeWidth={2.5} />
            <circle cx={markerX} cy={markerY} r={5} fill="#fbbf24" />
            <text x={260} y={170} textAnchor="middle" fill="#94a3b8" fontSize={10}>
              Delay Δτ / τ_c (P₁₁ = {p11.toFixed(3)})
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}

function G2CorrelationLab() {
  const [gamma, setGamma] = useState(1.0);
  const [omegaR, setOmegaR] = useState(3.5);

  const { thermalPath, coherentPath, antibunchPath } = useMemo(() => {
    const tPts: string[] = [];
    const cPts: string[] = [];
    const aPts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const tau = (i / 140) * 6;
      const x = 35 + (i / 140) * 490;
      const yT = 175 - (g2ThermalLorentzian(tau, gamma) / 2.2) * 145;
      const yC = 175 - (g2Coherent() / 2.2) * 145;
      const yA = 175 - (g2ResonanceFluorescence(tau, omegaR, gamma) / 2.2) * 145;
      tPts.push(`${x.toFixed(1)},${yT.toFixed(1)}`);
      cPts.push(`${x.toFixed(1)},${yC.toFixed(1)}`);
      aPts.push(`${x.toFixed(1)},${yA.toFixed(1)}`);
    }
    return {
      thermalPath: `M ${tPts.join(" L ")}`,
      coherentPath: `M ${cPts.join(" L ")}`,
      antibunchPath: `M ${aPts.join(" L ")}`,
    };
  }, [gamma, omegaR]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Lab 2: Second-Order Correlation Function <MathInline tex="g^{(2)}(\tau)" />
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Compare bunched thermal light (<MathInline tex="g^{(2)}(0)=2" />), coherent laser light
            (<MathInline tex="g^{(2)}(\tau)=1" />), and antibunched single-atom resonance
            fluorescence (<MathInline tex="g^{(2)}(0)=0" />).
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <SourceBadge citation={{ book: "SZ", chapter: 4, section: "4.4", page: "121–137" }} />
          <SourceBadge citation={{ book: "GK", chapter: 5, section: "5.4", page: "127–133" }} />
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="g2-gamma">Decay rate / linewidth γ</label>
              <span className="font-mono text-indigo-700">{gamma.toFixed(1)}</span>
            </div>
            <input
              id="g2-gamma"
              type="range"
              min={0.3}
              max={2.5}
              step={0.1}
              value={gamma}
              onChange={(e) => setGamma(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="g2-omega">Atom Rabi drive Ω_R</label>
              <span className="font-mono text-indigo-700">{omegaR.toFixed(1)}</span>
            </div>
            <input
              id="g2-omega"
              type="range"
              min={0.5}
              max={8}
              step={0.25}
              value={omegaR}
              onChange={(e) => setOmegaR(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600"
            />
          </div>

          <ul className="space-y-1.5 rounded-lg bg-white p-3 text-xs shadow-xs">
            <li className="flex items-center justify-between">
              <span className="text-amber-700 font-semibold">Thermal (bunched):</span>
              <span className="font-mono">g⁽²⁾(0) = 2</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-emerald-700 font-semibold">Coherent (random):</span>
              <span className="font-mono">g⁽²⁾(τ) = 1</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-sky-700 font-semibold">Single atom (antibunched):</span>
              <span className="font-mono">g⁽²⁾(0) = 0</span>
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 lg:col-span-2">
          <svg viewBox="0 0 540 195" className="h-auto w-full">
            <line x1={35} y1={175} x2={525} y2={175} stroke="#475569" strokeWidth={1} />
            <line x1={35} y1={20} x2={35} y2={175} stroke="#475569" strokeWidth={1} />
            <path d={coherentPath} fill="none" stroke="#34d399" strokeDasharray="5 4" strokeWidth={1.8} />
            <path d={thermalPath} fill="none" stroke="#fbbf24" strokeWidth={2.2} />
            <path d={antibunchPath} fill="none" stroke="#38bdf8" strokeWidth={2.2} />
            <text x={14} y={46} fill="#94a3b8" fontSize={10}>2</text>
            <text x={14} y={112} fill="#94a3b8" fontSize={10}>1</text>
            <text x={14} y={177} fill="#94a3b8" fontSize={10}>0</text>
            <text x={280} y={191} textAnchor="middle" fill="#94a3b8" fontSize={10}>
              Time delay τ
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}

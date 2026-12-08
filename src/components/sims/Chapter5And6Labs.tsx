"use client";

import { useMemo, useState } from "react";
import {
  jaynesCummingsInversion,
  jcTimescales,
  lorentzianSpectrum,
  semiclassicalRabi,
  weisskopfWigner,
} from "@/lib/physics/atomField";
import { MathInline } from "../Math";
import { SourceBadge } from "../SourceBadge";

export function Chapter5Labs() {
  const [omegaR, setOmegaR] = useState(2.0);
  const [delta, setDelta] = useState(0.0);

  const omegaGen = Math.sqrt(omegaR * omegaR + delta * delta);
  const maxPop = omegaGen > 0 ? Math.pow(omegaR / omegaGen, 2) : 0;

  const { paPath, pbPath } = useMemo(() => {
    const aPts: string[] = [];
    const bPts: string[] = [];
    const tMax = 10;
    for (let i = 0; i <= 160; i++) {
      const t = (i / 160) * tMax;
      const { pExcited, pGround } = semiclassicalRabi(t, omegaR, delta);
      const x = 35 + (i / 160) * 490;
      const ya = 175 - pExcited * 145;
      const yb = 175 - pGround * 145;
      aPts.push(`${x.toFixed(1)},${ya.toFixed(1)}`);
      bPts.push(`${x.toFixed(1)},${yb.toFixed(1)}`);
    }
    return { paPath: `M ${aPts.join(" L ")}`, pbPath: `M ${bPts.join(" L ")}` };
  }, [omegaR, delta]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Interactive Semiclassical Rabi Oscillations Lab
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            An atom starting in <MathInline tex="|b\rangle" /> driven by a classical field oscillates
            at the generalized Rabi frequency{" "}
            <MathInline tex="\Omega = \sqrt{\Omega_R^2 + \Delta^2}" /> with maximum excited-state
            population <MathInline tex="P_{a,\max} = \Omega_R^2 / \Omega^2" />.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <SourceBadge citation={{ book: "SZ", chapter: 5, section: "5.2", equation: "(5.2.16)–(5.2.23)", page: "153" }} />
          <SourceBadge citation={{ book: "GK", chapter: 4, section: "4.2", page: "76–82" }} />
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="rabi-or">Resonant Rabi frequency Ω_R</label>
              <span className="font-mono text-indigo-700">{omegaR.toFixed(1)}</span>
            </div>
            <input
              id="rabi-or"
              type="range"
              min={0.5}
              max={5}
              step={0.1}
              value={omegaR}
              onChange={(e) => setOmegaR(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="rabi-delta">Detuning Δ = ω − ν</label>
              <span className="font-mono text-indigo-700">{delta.toFixed(1)}</span>
            </div>
            <input
              id="rabi-delta"
              type="range"
              min={-5}
              max={5}
              step={0.1}
              value={delta}
              onChange={(e) => setDelta(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-600"
            />
          </div>

          <div className="space-y-1.5 rounded-lg bg-white p-3 text-xs shadow-xs">
            <div className="flex justify-between">
              <span>Generalized Rabi Ω:</span>
              <span className="font-mono font-semibold text-indigo-700">
                {omegaGen.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Peak excited pop. P_a,max:</span>
              <span className="font-mono font-semibold text-emerald-700">
                {(maxPop * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between">
              <span>π-pulse duration t_π = π/Ω:</span>
              <span className="font-mono font-semibold text-slate-900">
                {(Math.PI / omegaGen).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 lg:col-span-2">
          <svg viewBox="0 0 540 195" className="h-auto w-full">
            <line x1={35} y1={175} x2={525} y2={175} stroke="#475569" strokeWidth={1} />
            <line x1={35} y1={30} x2={525} y2={30} stroke="#334155" strokeDasharray="3 3" />
            <path d={paPath} fill="none" stroke="#818cf8" strokeWidth={2.4} />
            <path d={pbPath} fill="none" stroke="#34d399" strokeDasharray="5 3" strokeWidth={1.8} />
            <text x={42} y={20} fill="#818cf8" fontSize={10}>— P_a(t) excited</text>
            <text x={155} y={20} fill="#34d399" fontSize={10}>--- P_b(t) ground</text>
            <text x={16} y={34} fill="#94a3b8" fontSize={10}>1</text>
            <text x={16} y={177} fill="#94a3b8" fontSize={10}>0</text>
            <text x={280} y={191} textAnchor="middle" fill="#94a3b8" fontSize={10}>
              Time t
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}

export function Chapter6Labs() {
  const [fieldType, setFieldType] = useState<"coherent" | "fock" | "thermal">("coherent");
  const [nParam, setNParam] = useState(16);
  const [delta, setDelta] = useState(0);
  const [gamma, setGamma] = useState(1.0);

  const g = 1.0;
  const { tCollapse, tRevival } = jcTimescales(g, nParam);
  const tMax = fieldType === "coherent" ? Math.max(35, tRevival * 1.45) : 25;

  const jcPath = useMemo(() => {
    const samples = 420;
    const pts: string[] = [];
    for (let i = 0; i <= samples; i++) {
      const t = (i / samples) * tMax;
      const w = jaynesCummingsInversion(t, g, fieldType, nParam, delta);
      const x = 35 + (i / samples) * 490;
      const y = 105 - w * 78;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `M ${pts.join(" L ")}`;
  }, [fieldType, nParam, delta, tMax]);

  const revivalX = 35 + (tRevival / tMax) * 490;

  const { decayPath, specPath } = useMemo(() => {
    const dPts: string[] = [];
    const sPts: string[] = [];
    const maxS = lorentzianSpectrum(0, gamma);
    for (let i = 0; i <= 100; i++) {
      const t = (i / 100) * 5;
      const x = 25 + (i / 100) * 210;
      const yD = 125 - weisskopfWigner(t, gamma).pExcited * 95;
      dPts.push(`${x.toFixed(1)},${yD.toFixed(1)}`);

      const det = -5 + (i / 100) * 10;
      const sx = 285 + (i / 100) * 210;
      const yS = 125 - (lorentzianSpectrum(det, gamma) / maxS) * 95;
      sPts.push(`${sx.toFixed(1)},${yS.toFixed(1)}`);
    }
    return { decayPath: `M ${dPts.join(" L ")}`, specPath: `M ${sPts.join(" L ")}` };
  }, [gamma]);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Lab 1: Jaynes-Cummings Collapse &amp; Revival Simulator
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              In a coherent field, different photon-number Rabi frequencies{" "}
              <MathInline tex="\Omega_n = 2g\sqrt{n+1}" /> dephase (collapse at{" "}
              <MathInline tex="t_c \sim 1/g" />) and later rephase (quantum revival at{" "}
              <MathInline tex="t_R \approx 2\pi\sqrt{\bar{n}}/g" />)—direct proof of discrete photons!
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <SourceBadge citation={{ book: "SZ", chapter: 6, section: "6.2", equation: "(6.2.20)", page: "199" }} />
            <SourceBadge citation={{ book: "Meystre", chapter: 3, section: "3.3", page: "81–83" }} />
          </div>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-200/70 p-1">
              {(["coherent", "fock", "thermal"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFieldType(t)}
                  className={`rounded-md py-1.5 text-xs font-semibold capitalize transition ${
                    fieldType === t
                      ? "bg-white text-indigo-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-800">
                <label htmlFor="jc-n">
                  {fieldType === "fock" ? "Photon number n" : "Mean photon number n̄"}
                </label>
                <span className="font-mono text-indigo-700">{nParam}</span>
              </div>
              <input
                id="jc-n"
                type="range"
                min={fieldType === "fock" ? 0 : 1}
                max={fieldType === "thermal" ? 12 : 30}
                step={1}
                value={Math.min(nParam, fieldType === "thermal" ? 12 : 30)}
                onChange={(e) => setNParam(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-800">
                <label htmlFor="jc-delta">Detuning Δ / g</label>
                <span className="font-mono text-indigo-700">{delta.toFixed(1)}</span>
              </div>
              <input
                id="jc-delta"
                type="range"
                min={0}
                max={6}
                step={0.2}
                value={delta}
                onChange={(e) => setDelta(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>

            {fieldType === "coherent" && (
              <div className="space-y-1.5 rounded-lg bg-white p-3 text-xs shadow-xs">
                <div className="flex justify-between">
                  <span>Collapse time g·t_c:</span>
                  <span className="font-mono font-semibold">{tCollapse.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>First revival g·t_R:</span>
                  <span className="font-mono font-semibold text-amber-700">
                    {tRevival.toFixed(1)}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 lg:col-span-2">
            <svg viewBox="0 0 540 205" className="h-auto w-full">
              <line x1={35} y1={105} x2={525} y2={105} stroke="#475569" strokeDasharray="4 3" />
              {fieldType === "coherent" && revivalX < 520 && (
                <>
                  <line
                    x1={revivalX}
                    y1={20}
                    x2={revivalX}
                    y2={185}
                    stroke="#fbbf24"
                    strokeDasharray="4 3"
                  />
                  <text x={revivalX + 4} y={30} fill="#fbbf24" fontSize={10}>
                    t_R ≈ {tRevival.toFixed(1)}
                  </text>
                </>
              )}
              <path d={jcPath} fill="none" stroke="#818cf8" strokeWidth={1.7} />
              <text x={12} y={30} fill="#94a3b8" fontSize={10}>+1</text>
              <text x={16} y={108} fill="#94a3b8" fontSize={10}>0</text>
              <text x={12} y={185} fill="#94a3b8" fontSize={10}>−1</text>
              <text x={280} y={199} textAnchor="middle" fill="#94a3b8" fontSize={10}>
                Scaled time g·t (Atomic Inversion W(t))
              </text>
            </svg>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Lab 2: Weisskopf-Wigner Spontaneous Emission &amp; Natural Lorentzian Linewidth
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Coupling to a continuum of free-space vacuum modes turns reversible Rabi oscillation
              into irreversible exponential decay <MathInline tex="e^{-\Gamma t}" /> and a
              Lorentzian spectrum of FWHM <MathInline tex="\Gamma" />.
            </p>
          </div>
          <SourceBadge citation={{ book: "SZ", chapter: 6, section: "6.3", page: "206–210" }} />
        </div>

        <div className="mt-3 max-w-xs">
          <div className="flex justify-between text-xs font-medium text-slate-800">
            <label htmlFor="ww-gamma">Spontaneous decay rate Γ</label>
            <span className="font-mono text-indigo-700">{gamma.toFixed(1)}</span>
          </div>
          <input
            id="ww-gamma"
            type="range"
            min={0.3}
            max={3.0}
            step={0.1}
            value={gamma}
            onChange={(e) => setGamma(Number(e.target.value))}
            className="mt-1 w-full accent-indigo-600"
          />
        </div>

        <div className="mt-3 rounded-xl bg-slate-950 p-3">
          <svg viewBox="0 0 520 145" className="h-auto w-full">
            <line x1={25} y1={125} x2={235} y2={125} stroke="#475569" />
            <path d={decayPath} fill="none" stroke="#34d399" strokeWidth={2.2} />
            <text x={130} y={140} textAnchor="middle" fill="#94a3b8" fontSize={10}>
              Excited population P_a(t) = e^(−Γt)
            </text>

            <line x1={285} y1={125} x2={495} y2={125} stroke="#475569" />
            <path d={specPath} fill="none" stroke="#38bdf8" strokeWidth={2.2} />
            <text x={390} y={140} textAnchor="middle" fill="#94a3b8" fontSize={10}>
              Lorentzian spectrum S(ν − ω), FWHM = Γ
            </text>
          </svg>
        </div>
      </section>
    </div>
  );
}

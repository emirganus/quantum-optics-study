"use client";

import { useMemo, useState } from "react";
import {
  squeezedQuadratureStds,
  squeezedVacuumDistribution,
} from "@/lib/physics/wigner";
import { coherentDistribution, computePhotonStats } from "@/lib/physics/photonStats";
import { MathInline } from "../Math";
import { SourceBadge } from "../SourceBadge";

export function Chapter2Labs() {
  const [alphaMag, setAlphaMag] = useState(2.0);
  const [alphaPhaseDeg, setAlphaPhaseDeg] = useState(25);
  const [r, setR] = useState(0.7);
  const [thetaDeg, setThetaDeg] = useState(0);

  const theta = (thetaDeg * Math.PI) / 180;
  const alphaPhase = (alphaPhaseDeg * Math.PI) / 180;
  const x0 = alphaMag * Math.cos(alphaPhase);
  const y0 = alphaMag * Math.sin(alphaPhase);

  const sq = useMemo(() => squeezedQuadratureStds(r, theta), [r, theta]);
  const sqVacProbs = useMemo(() => squeezedVacuumDistribution(r, 16), [r]);
  const cohProbs = useMemo(
    () => coherentDistribution(alphaMag * alphaMag, 16),
    [alphaMag]
  );
  const sqVacStats = useMemo(
    () => computePhotonStats(squeezedVacuumDistribution(r, 100)),
    [r]
  );

  // SVG phase-space mapping: [-4, 4] -> [0, 320]
  const size = 320;
  const scale = size / 8;
  const cx = size / 2 + x0 * scale;
  const cy = size / 2 - y0 * scale;
  const rx = 0.5 * Math.exp(-r) * scale;
  const ry = 0.5 * Math.exp(r) * scale;
  const maxP = Math.max(...sqVacProbs, ...cohProbs, 0.25);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Lab 1: Coherent &amp; Squeezed State Phase-Space Uncertainty Ellipse
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Adjust displacement <MathInline tex="\alpha = |\alpha|e^{i\phi}" /> and squeezing{" "}
              <MathInline tex="\xi = r e^{i\theta}" /> to see quadrature noise drop below the
              vacuum limit (<MathInline tex="\Delta X_1 < 1/2" />) while preserving minimum
              uncertainty area.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <SourceBadge citation={{ book: "SZ", chapter: 2, section: "2.7", page: "63–65" }} />
            <SourceBadge citation={{ book: "GK", chapter: 7, section: "7.1", page: "150–159" }} />
          </div>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-3">
          <div className="space-y-3.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-800">
                <label htmlFor="ch2-alpha">Displacement |α|</label>
                <span className="font-mono text-indigo-700">{alphaMag.toFixed(1)}</span>
              </div>
              <input
                id="ch2-alpha"
                type="range"
                min={0}
                max={3}
                step={0.1}
                value={alphaMag}
                onChange={(e) => setAlphaMag(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-800">
                <label htmlFor="ch2-phi">Displacement phase φ</label>
                <span className="font-mono text-indigo-700">{alphaPhaseDeg}°</span>
              </div>
              <input
                id="ch2-phi"
                type="range"
                min={0}
                max={360}
                step={5}
                value={alphaPhaseDeg}
                onChange={(e) => setAlphaPhaseDeg(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-800">
                <label htmlFor="ch2-r">Squeeze parameter r</label>
                <span className="font-mono text-indigo-700">{r.toFixed(2)}</span>
              </div>
              <input
                id="ch2-r"
                type="range"
                min={0}
                max={1.4}
                step={0.05}
                value={r}
                onChange={(e) => setR(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-800">
                <label htmlFor="ch2-theta">Squeeze angle θ</label>
                <span className="font-mono text-indigo-700">{thetaDeg}°</span>
              </div>
              <input
                id="ch2-theta"
                type="range"
                min={0}
                max={360}
                step={10}
                value={thetaDeg}
                onChange={(e) => setThetaDeg(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>

            <div className="space-y-1.5 rounded-lg bg-white p-3 text-xs text-slate-700 shadow-xs">
              <div className="flex justify-between">
                <span>ΔX₁ (vacuum = 0.500):</span>
                <span
                  className={`font-mono font-semibold ${
                    sq.deltaX1 < 0.5 ? "text-emerald-700" : "text-slate-900"
                  }`}
                >
                  {sq.deltaX1.toFixed(3)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>ΔX₂ (vacuum = 0.500):</span>
                <span
                  className={`font-mono font-semibold ${
                    sq.deltaX2 < 0.5 ? "text-emerald-700" : "text-slate-900"
                  }`}
                >
                  {sq.deltaX2.toFixed(3)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Product ΔX₁·ΔX₂ (min = 0.250):</span>
                <span className="font-mono font-semibold text-indigo-700">
                  {sq.product.toFixed(3)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Squeezing (dB):</span>
                <span className="font-mono font-semibold text-emerald-700">
                  {sq.squeezingDb.toFixed(1)} dB
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-950 p-4 lg:col-span-2">
            <svg viewBox={`0 0 ${size} ${size}`} className="max-h-[300px] w-full max-w-[300px]">
              {/* Axes */}
              <line x1={0} y1={size / 2} x2={size} y2={size / 2} stroke="#334155" strokeWidth={1} />
              <line x1={size / 2} y1={0} x2={size / 2} y2={size} stroke="#334155" strokeWidth={1} />
              {/* Vacuum reference circle at origin */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={0.5 * scale}
                fill="none"
                stroke="#475569"
                strokeDasharray="4 3"
                strokeWidth={1.2}
              />
              {/* Displacement vector */}
              <line
                x1={size / 2}
                y1={size / 2}
                x2={cx}
                y2={cy}
                stroke="#94a3b8"
                strokeWidth={1.5}
              />
              {/* Coherent circle reference at alpha */}
              <circle
                cx={cx}
                cy={cy}
                r={0.5 * scale}
                fill="none"
                stroke="#64748b"
                strokeDasharray="3 3"
                strokeWidth={1}
              />
              {/* Squeezed uncertainty ellipse */}
              <ellipse
                cx={cx}
                cy={cy}
                rx={rx}
                ry={ry}
                transform={`rotate(${-thetaDeg / 2} ${cx} ${cy})`}
                fill="rgba(52, 211, 153, 0.35)"
                stroke="#34d399"
                strokeWidth={2}
              />
              <circle cx={cx} cy={cy} r={2.5} fill="#f8fafc" />
              <text x={size - 24} y={size / 2 - 6} fill="#94a3b8" fontSize={11}>
                X₁
              </text>
              <text x={size / 2 + 6} y={14} fill="#94a3b8" fontSize={11}>
                X₂
              </text>
            </svg>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Lab 2: Squeezed Vacuum Even-Photon Pairs vs. Coherent Poissonian P(n)
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Because <MathInline tex="S(\xi)" /> creates photons strictly in pairs (
              <MathInline tex="a^{\dagger 2}" />), squeezed vacuum <MathInline tex="|0, r\rangle" />{" "}
              has <MathInline tex="P(2k+1) = 0" /> for all odd <MathInline tex="n" /> and mean{" "}
              <MathInline tex="\langle n\rangle = \sinh^2 r" /> ({sqVacStats.meanN.toFixed(2)}).
            </p>
          </div>
          <SourceBadge citation={{ book: "GK", chapter: 7, section: "7.1", equation: "(7.34)", page: "155" }} />
        </div>

        <div className="mt-4 rounded-xl bg-slate-950 p-4">
          <svg viewBox="0 0 560 190" className="h-auto w-full">
            {sqVacProbs.map((pSq, idx) => {
              const pCoh = cohProbs[idx];
              const groupW = 29;
              const x = 32 + idx * groupW;
              const hSq = (pSq / maxP) * 135;
              const hCoh = (pCoh / maxP) * 135;
              return (
                <g key={idx}>
                  <rect
                    x={x}
                    y={160 - hSq}
                    width={11}
                    height={Math.max(1, hSq)}
                    rx={2}
                    fill="#34d399"
                  />
                  <rect
                    x={x + 12}
                    y={160 - hCoh}
                    width={11}
                    height={Math.max(1, hCoh)}
                    rx={2}
                    fill="#818cf8"
                    opacity={0.85}
                  />
                  <text x={x + 11} y={176} textAnchor="middle" fill="#94a3b8" fontSize={9}>
                    {idx}
                  </text>
                </g>
              );
            })}
            <line x1={26} y1={160} x2={540} y2={160} stroke="#475569" strokeWidth={1} />
            <rect x={360} y={10} width={10} height={10} rx={2} fill="#34d399" />
            <text x={375} y={19} fill="#e2e8f0" fontSize={10}>
              Squeezed vacuum |0, r⟩
            </text>
            <rect x={360} y={26} width={10} height={10} rx={2} fill="#818cf8" />
            <text x={375} y={35} fill="#e2e8f0" fontSize={10}>
              Coherent |α⟩
            </text>
          </svg>
        </div>
      </section>
    </div>
  );
}

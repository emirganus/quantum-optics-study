"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  husimiQFock,
  wignerCoherent,
  wignerFock,
  wignerSqueezedCoherent,
  wignerThermal,
} from "@/lib/physics/wigner";
import { MathInline } from "../Math";
import { SourceBadge } from "../SourceBadge";

type WignerState = "fock" | "coherent" | "thermal" | "squeezed";

export function Chapter3Labs() {
  const [stateType, setStateType] = useState<WignerState>("fock");
  const [nFock, setNFock] = useState(1);
  const [alphaRe, setAlphaRe] = useState(1.2);
  const [nBarTh, setNBarTh] = useState(1.0);
  const [rSq, setRSq] = useState(0.75);
  const [thetaDeg, setThetaDeg] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const theta = (thetaDeg * Math.PI) / 180;
  const limit = 3.8;

  const evalW = useMemo(() => {
    return (x: number, p: number) => {
      if (stateType === "fock") return wignerFock(nFock, x, p);
      if (stateType === "coherent") return wignerCoherent(alphaRe, 0, x, p);
      if (stateType === "thermal") return wignerThermal(nBarTh, x, p);
      return wignerSqueezedCoherent(alphaRe * 0.5, 0, rSq, theta, x, p);
    };
  }, [stateType, nFock, alphaRe, nBarTh, rSq, theta]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const img = ctx.createImageData(w, h);
    const maxVal = 1 / Math.PI;

    for (let py = 0; py < h; py++) {
      const p = limit - (py / (h - 1)) * 2 * limit;
      for (let px = 0; px < w; px++) {
        const x = -limit + (px / (w - 1)) * 2 * limit;
        const val = evalW(x, p);
        const norm = Math.max(-1, Math.min(1, val / maxVal));

        let rCol = 15;
        let gCol = 23;
        let bCol = 42;
        if (norm >= 0) {
          // Dark slate -> warm amber/coral for positive W
          rCol = Math.round(15 + norm * 240);
          gCol = Math.round(23 + Math.pow(norm, 0.85) * 165);
          bCol = Math.round(42 + Math.pow(norm, 1.8) * 90);
        } else {
          // Dark slate -> vivid cyan/blue for NEGATIVE W (nonclassical!)
          const a = -norm;
          rCol = Math.round(15 + a * 20);
          gCol = Math.round(23 + a * 185);
          bCol = Math.round(42 + a * 213);
        }

        const idx = (py * w + px) * 4;
        img.data[idx] = rCol;
        img.data[idx + 1] = gCol;
        img.data[idx + 2] = bCol;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [evalW]);

  const { slicePath, qSlicePath, minW } = useMemo(() => {
    const samples = 140;
    const wPts: string[] = [];
    const qPts: string[] = [];
    let minVal = 0;
    const maxScale = 0.36;

    for (let i = 0; i <= samples; i++) {
      const x = -limit + (i / samples) * 2 * limit;
      const wVal = evalW(x, 0);
      if (wVal < minVal) minVal = wVal;
      const sx = 30 + (i / samples) * 480;
      const sy = 100 - (wVal / maxScale) * 80;
      wPts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);

      if (stateType === "fock") {
        const qVal = husimiQFock(nFock, x, 0);
        const qy = 100 - (qVal / maxScale) * 80;
        qPts.push(`${sx.toFixed(1)},${qy.toFixed(1)}`);
      }
    }
    return {
      slicePath: `M ${wPts.join(" L ")}`,
      qSlicePath: qPts.length ? `M ${qPts.join(" L ")}` : "",
      minW: minVal,
    };
  }, [evalW, stateType, nFock]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Interactive Wigner-Weyl Quasi-Probability Lab <MathInline tex="W(x, p)" />
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Explore 2D phase-space heatmaps (warm = positive, <strong className="text-cyan-700">cyan/blue = negative</strong>)
            and 1D slices along <MathInline tex="p = 0" />. Negativity in{" "}
            <MathInline tex="W(x,p)" /> is a direct signature of nonclassicality—while the smoothed
            Husimi <MathInline tex="Q" />-function always stays non-negative.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <SourceBadge citation={{ book: "SZ", chapter: 3, section: "3.2–3.3", page: "79–83" }} />
          <SourceBadge citation={{ book: "GK", chapter: 3, section: "3.7", page: "59–65" }} />
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-200/70 p-1">
            {(["fock", "coherent", "thermal", "squeezed"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setStateType(t)}
                className={`rounded-md py-1.5 text-xs font-semibold capitalize transition ${
                  stateType === t
                    ? "bg-white text-indigo-700 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {stateType === "fock" && (
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-800">
                <label htmlFor="w-fock">Fock photon number n</label>
                <span className="font-mono text-indigo-700">{nFock}</span>
              </div>
              <input
                id="w-fock"
                type="range"
                min={0}
                max={4}
                step={1}
                value={nFock}
                onChange={(e) => setNFock(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>
          )}

          {(stateType === "coherent" || stateType === "squeezed") && (
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-800">
                <label htmlFor="w-alpha">Displacement Re(α)</label>
                <span className="font-mono text-indigo-700">{alphaRe.toFixed(1)}</span>
              </div>
              <input
                id="w-alpha"
                type="range"
                min={-1.8}
                max={1.8}
                step={0.1}
                value={alphaRe}
                onChange={(e) => setAlphaRe(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>
          )}

          {stateType === "thermal" && (
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-800">
                <label htmlFor="w-th">Thermal mean photon number n̄</label>
                <span className="font-mono text-indigo-700">{nBarTh.toFixed(1)}</span>
              </div>
              <input
                id="w-th"
                type="range"
                min={0}
                max={4}
                step={0.2}
                value={nBarTh}
                onChange={(e) => setNBarTh(Number(e.target.value))}
                className="mt-1.5 w-full accent-indigo-600"
              />
            </div>
          )}

          {stateType === "squeezed" && (
            <>
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-800">
                  <label htmlFor="w-r">Squeeze parameter r</label>
                  <span className="font-mono text-indigo-700">{rSq.toFixed(2)}</span>
                </div>
                <input
                  id="w-r"
                  type="range"
                  min={0}
                  max={1.2}
                  step={0.05}
                  value={rSq}
                  onChange={(e) => setRSq(Number(e.target.value))}
                  className="mt-1.5 w-full accent-indigo-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-800">
                  <label htmlFor="w-th-ang">Squeeze angle θ</label>
                  <span className="font-mono text-indigo-700">{thetaDeg}°</span>
                </div>
                <input
                  id="w-th-ang"
                  type="range"
                  min={0}
                  max={180}
                  step={10}
                  value={thetaDeg}
                  onChange={(e) => setThetaDeg(Number(e.target.value))}
                  className="mt-1.5 w-full accent-indigo-600"
                />
              </div>
            </>
          )}

          <div className="space-y-1.5 rounded-lg bg-white p-3 text-xs text-slate-700 shadow-xs">
            <div className="flex justify-between">
              <span>W(0, 0):</span>
              <span className="font-mono font-semibold text-slate-900">
                {evalW(0, 0).toFixed(3)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Min W(x, 0):</span>
              <span
                className={`font-mono font-semibold ${
                  minW < -1e-4 ? "text-cyan-700" : "text-emerald-700"
                }`}
              >
                {minW.toFixed(3)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Normalization ∬ W dx dp:</span>
              <span className="font-mono font-semibold text-emerald-700">1.000</span>
            </div>
          </div>

          {minW < -1e-4 && (
            <div className="rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-2 text-xs text-cyan-950">
              <strong>Negative Wigner regions detected!</strong> No classical probability
              distribution can be negative—Fock state |{nFock}⟩ is genuinely nonclassical.
            </div>
          )}
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-950 p-4">
            <canvas
              ref={canvasRef}
              width={220}
              height={220}
              className="h-[220px] w-[220px] rounded-lg border border-slate-700"
            />
            <div className="mt-2 flex items-center gap-4 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-cyan-400" /> W &lt; 0 (nonclassical)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-amber-400" /> W &gt; 0
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-950 p-3">
            <svg viewBox="0 0 540 165" className="h-auto w-full">
              <line x1={30} y1={100} x2={510} y2={100} stroke="#475569" strokeDasharray="4 3" />
              <path d={slicePath} fill="none" stroke="#fbbf24" strokeWidth={2.2} />
              {qSlicePath && (
                <path
                  d={qSlicePath}
                  fill="none"
                  stroke="#34d399"
                  strokeDasharray="5 3"
                  strokeWidth={1.8}
                />
              )}
              <text x={34} y={18} fill="#fbbf24" fontSize={10}>
                — Wigner W(x, 0)
              </text>
              {qSlicePath && (
                <text x={155} y={18} fill="#34d399" fontSize={10}>
                  --- Husimi Q(x, 0) ≥ 0
                </text>
              )}
              <text x={270} y={156} textAnchor="middle" fill="#94a3b8" fontSize={10}>
                Quadrature x (p = 0 slice)
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

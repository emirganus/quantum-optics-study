"use client";

import { useMemo, useState } from "react";
import {
  casimirForce,
  casimirPressure,
  runningWaveFockIntensityNormalized,
  standingWaveFockRmsNormalized,
  weltonLambShift2S,
} from "@/lib/physics/radiation";
import {
  coherentDistribution,
  computePhotonStats,
  fockDistribution,
  thermalDistribution,
} from "@/lib/physics/photonStats";
import { MathInline } from "../Math";
import { SourceBadge } from "../SourceBadge";

export function Chapter1Labs() {
  return (
    <div className="space-y-8">
      <CavityVacuumLab />
      <PhotonStatsComparatorLab />
      <LambAndCasimirLab />
    </div>
  );
}

function CavityVacuumLab() {
  const [n, setN] = useState(0);
  const [j, setJ] = useState(2);

  const width = 560;
  const height = 220;
  const padX = 42;
  const padY = 24;
  const plotW = width - 2 * padX;
  const plotH = height - 2 * padY;
  const midY = padY + plotH / 2;
  const maxAmp = Math.sqrt(2 * 12 + 1); // Scale fixed for n up to 12

  const { upperPath, lowerPath, fillPath } = useMemo(() => {
    const samples = 120;
    const upperPts: string[] = [];
    const lowerPts: string[] = [];

    for (let i = 0; i <= samples; i++) {
      const z = i / samples;
      const rms = standingWaveFockRmsNormalized(n, j, z);
      const x = padX + z * plotW;
      const dy = (rms / maxAmp) * (plotH / 2 - 6);
      upperPts.push(`${x.toFixed(1)},${(midY - dy).toFixed(1)}`);
      lowerPts.push(`${x.toFixed(1)},${(midY + dy).toFixed(1)}`);
    }

    const uPath = `M ${upperPts.join(" L ")}`;
    const lPath = `M ${lowerPts.join(" L ")}`;
    const fPath = `M ${upperPts.join(" L ")} L ${lowerPts.reverse().join(" L ")} Z`;
    return { upperPath: uPath, lowerPath: lPath, fillPath: fPath };
  }, [n, j, maxAmp, midY, plotH, plotW]);

  const peakRms = Math.sqrt(2 * n + 1);
  const runningIntensity = runningWaveFockIntensityNormalized(n);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Lab 1: Quantized 1D Cavity Mode &amp; Zero-Point Fluctuations
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Explore why a Fock state <MathInline tex="|n\rangle" /> has zero mean electric field{" "}
            <MathInline tex="\langle n|E_x|n\rangle = 0" /> yet nonzero RMS fluctuations{" "}
            <MathInline tex="\Delta E_x(z) = \mathscr{E}_j\sqrt{2n+1}\,|\sin(k_j z)|" /> — even in vacuum (
            <MathInline tex="n = 0" />).
          </p>
        </div>
        <SourceBadge
          citation={{ chapter: 1, section: "1.1–1.2", equation: "(1.1.15), (1.2.21)", page: "5, 11" }}
        />
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div>
            <div className="flex justify-between text-sm font-medium text-slate-800">
              <label htmlFor="fock-n">Photon number n</label>
              <span className="font-mono text-indigo-700">{n}</span>
            </div>
            <input
              id="fock-n"
              type="range"
              min={0}
              max={12}
              step={1}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-500">
              <span>0 (vacuum)</span>
              <span>6</span>
              <span>12</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium text-slate-800">
              <label htmlFor="mode-j">Cavity mode index j</label>
              <span className="font-mono text-indigo-700">{j}</span>
            </div>
            <input
              id="mode-j"
              type="range"
              min={1}
              max={5}
              step={1}
              value={j}
              onChange={(e) => setJ(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-500">
              <span>j = 1</span>
              <span>j = 3</span>
              <span>j = 5</span>
            </div>
          </div>

          <div className="space-y-2 rounded-lg bg-white p-3 text-xs text-slate-700 shadow-xs">
            <div className="flex justify-between">
              <span>Energy eigenvalue:</span>
              <span className="font-mono font-semibold text-slate-900">
                {(n + 0.5).toFixed(1)} ħν_j
              </span>
            </div>
            <div className="flex justify-between">
              <span>Mean field ⟨E_x⟩:</span>
              <span className="font-mono font-semibold text-slate-900">0</span>
            </div>
            <div className="flex justify-between">
              <span>Peak ΔE_x / ℰ_j:</span>
              <span className="font-mono font-semibold text-indigo-700">
                {peakRms.toFixed(3)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Running-wave ⟨E²⟩ / |ℰ|²:</span>
              <span className="font-mono font-semibold text-slate-900">
                {runningIntensity.toFixed(1)}
              </span>
            </div>
          </div>

          {n === 0 && (
            <div className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs text-indigo-900">
              <strong>Vacuum state |0⟩:</strong> Zero photons are present, yet the field fluctuates with RMS{" "}
              <MathInline tex="\Delta E_x(z) = \mathscr{E}_j |\sin(k_j z)|" /> and zero-point energy{" "}
              <MathInline tex="E_0 = \frac{1}{2}\hbar\nu_j" />.
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 lg:col-span-2">
          <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
            {/* Cavity mirrors */}
            <line x1={padX} y1={padY} x2={padX} y2={height - padY} stroke="#94a3b8" strokeWidth={3} />
            <line
              x1={width - padX}
              y1={padY}
              x2={width - padX}
              y2={height - padY}
              stroke="#94a3b8"
              strokeWidth={3}
            />
            {/* Mean field = 0 */}
            <line
              x1={padX}
              y1={midY}
              x2={width - padX}
              y2={midY}
              stroke="#64748b"
              strokeDasharray="5 4"
              strokeWidth={1.5}
            />
            {/* Shaded ±RMS quantum fluctuation band */}
            <path d={fillPath} fill="rgba(99, 102, 241, 0.28)" />
            <path d={upperPath} fill="none" stroke="#818cf8" strokeWidth={2.2} />
            <path d={lowerPath} fill="none" stroke="#818cf8" strokeWidth={2.2} />

            {/* Labels */}
            <text x={padX} y={height - 6} fill="#94a3b8" fontSize={11}>
              z = 0 (mirror)
            </text>
            <text x={width - padX - 68} y={height - 6} fill="#94a3b8" fontSize={11}>
              z = L (mirror)
            </text>
            <text x={padX + 8} y={padY + 12} fill="#c7d2fe" fontSize={11}>
              ±ΔE_x(z) / ℰ_j envelope (mode j={j}, n={n})
            </text>
            <text x={width - padX - 96} y={midY - 6} fill="#94a3b8" fontSize={10}>
              ⟨E_x⟩ = 0
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}

function PhotonStatsComparatorLab() {
  const [stateType, setStateType] = useState<"fock" | "coherent" | "thermal">("fock");
  const [meanN, setMeanN] = useState(3);
  const nMax = 18;

  const { probs, stats } = useMemo(() => {
    const p =
      stateType === "fock"
        ? fockDistribution(Math.round(meanN), nMax)
        : stateType === "coherent"
          ? coherentDistribution(meanN, nMax)
          : thermalDistribution(meanN, nMax);

    // Use a wider truncation for exact moment display on thermal tail
    const fullP =
      stateType === "fock"
        ? fockDistribution(Math.round(meanN), 50)
        : stateType === "coherent"
          ? coherentDistribution(meanN, 120)
          : thermalDistribution(meanN, 300);

    return { probs: p, stats: computePhotonStats(fullP) };
  }, [stateType, meanN]);

  const maxP = Math.max(...probs, 0.25);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Lab 2: Photon Number Statistics <MathInline tex="P(n)" /> &amp;{" "}
            <MathInline tex="g^{(2)}(0)" /> Comparator
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Compare the sharp Fock number state (Ch. 1) against coherent (Ch. 2 preview) and single-mode
            thermal (Ch. 3 preview) photon distributions.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <SourceBadge citation={{ chapter: 1, section: "1.2", page: "10" }} />
          {stateType !== "fock" && (
            <SourceBadge
              citation={{
                chapter: stateType === "coherent" ? 2 : 3,
                isSupplemental: true,
                note: stateType === "coherent" ? "Preview of Ch. 2" : "Preview of Ch. 3",
              }}
            />
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-200/70 p-1">
            {(["fock", "coherent", "thermal"] as const).map((t) => (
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

          <div>
            <div className="flex justify-between text-sm font-medium text-slate-800">
              <label htmlFor="mean-n">
                {stateType === "fock" ? "Photon number n₀" : "Mean photon number ⟨n⟩"}
              </label>
              <span className="font-mono text-indigo-700">
                {stateType === "fock" ? Math.round(meanN) : meanN.toFixed(1)}
              </span>
            </div>
            <input
              id="mean-n"
              type="range"
              min={1}
              max={10}
              step={stateType === "fock" ? 1 : 0.5}
              value={stateType === "fock" ? Math.round(meanN) : meanN}
              onChange={(e) => setMeanN(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </div>

          <div className="space-y-2 rounded-lg bg-white p-3 text-xs text-slate-700 shadow-xs">
            <div className="flex justify-between">
              <span>Normalization Σ P(n):</span>
              <span className="font-mono font-semibold text-emerald-700">
                {stats.norm.toFixed(4)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Mean ⟨n⟩:</span>
              <span className="font-mono font-semibold text-slate-900">
                {stats.meanN.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Spread Δn:</span>
              <span className="font-mono font-semibold text-slate-900">
                {stats.deltaN.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Mandel Q:</span>
              <span className="font-mono font-semibold text-slate-900">
                {stats.mandelQ.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-2">
              <span className="font-semibold text-slate-900">g⁽²⁾(0):</span>
              <span className="font-mono font-bold text-indigo-700">
                {stats.g2Zero.toFixed(3)}
              </span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-600">
            {stateType === "fock" &&
              "Sub-Poissonian (nonclassical): Δn = 0 and g⁽²⁾(0) = 1 − 1/n₀. For a single photon |1⟩, g⁽²⁾(0) = 0."}
            {stateType === "coherent" &&
              "Poissonian: Δn = √⟨n⟩, Mandel Q = 0, and g⁽²⁾(0) = 1 for all mean photon numbers."}
            {stateType === "thermal" &&
              "Super-Poissonian (bunched): Bose-Einstein distribution peaks at n = 0 with g⁽²⁾(0) = 2."}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 lg:col-span-2">
          <svg viewBox="0 0 560 220" className="h-auto w-full">
            {probs.map((p, idx) => {
              const barW = 22;
              const gap = 5;
              const x = 32 + idx * (barW + gap);
              const h = (p / maxP) * 155;
              const y = 185 - h;
              return (
                <g key={idx}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={Math.max(1, h)}
                    rx={3}
                    fill={
                      stateType === "fock"
                        ? "#818cf8"
                        : stateType === "coherent"
                          ? "#34d399"
                          : "#fbbf24"
                    }
                  />
                  {idx % 2 === 0 && (
                    <text
                      x={x + barW / 2}
                      y={202}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize={10}
                    >
                      {idx}
                    </text>
                  )}
                  {p > 0.04 && (
                    <text
                      x={x + barW / 2}
                      y={y - 5}
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize={9}
                    >
                      {p.toFixed(2)}
                    </text>
                  )}
                </g>
              );
            })}
            <line x1={26} y1={185} x2={545} y2={185} stroke="#475569" strokeWidth={1.2} />
            <text x={280} y={216} textAnchor="middle" fill="#94a3b8" fontSize={10}>
              Photon number n
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}

function LambAndCasimirLab() {
  const [cutoffMult, setCutoffMult] = useState(1);
  const [distanceNm, setDistanceNm] = useState(200);
  const [areaCm2, setAreaCm2] = useState(1);

  const defaultLamb = useMemo(() => weltonLambShift2S(), []);
  const lamb = useMemo(
    () => weltonLambShift2S(defaultLamb.defaultCutoffRatio * cutoffMult),
    [defaultLamb.defaultCutoffRatio, cutoffMult]
  );

  const distanceM = distanceNm * 1e-9;
  const areaM2 = areaCm2 * 1e-4;
  const pressurePa = casimirPressure(distanceM);
  const forceN = casimirForce(distanceM, areaM2);

  return (
    <section className="grid gap-6 lg:grid-cols-2">
      {/* Welton Lamb Shift */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900">
            Lab 3A: Welton&apos;s Lamb Shift Cutoff Sensitivity
          </h3>
          <SourceBadge
            citation={{ chapter: 1, section: "1.3", equation: "(1.3.14)", page: "16" }}
          />
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          In Welton&apos;s heuristic model, vacuum fluctuations smear the electron position{" "}
          <MathInline tex="\langle(\delta\mathbf{r})^2\rangle_{\text{vac}} \propto \ln(k_{\max}/k_{\min})" />.
          Because the cutoff enters logarithmically, the <MathInline tex="2S_{1/2}" /> shift stays
          near ~1 GHz even if the cutoff ratio changes by an order of magnitude.
        </p>

        <div className="mt-4">
          <div className="flex justify-between text-xs font-medium text-slate-800">
            <label htmlFor="lamb-cutoff">Cutoff ratio multiplier (× S&amp;Z default)</label>
            <span className="font-mono text-indigo-700">{cutoffMult.toFixed(1)}×</span>
          </div>
          <input
            id="lamb-cutoff"
            type="range"
            min={0.2}
            max={10}
            step={0.2}
            value={cutoffMult}
            onChange={(e) => setCutoffMult(Number(e.target.value))}
            className="mt-2 w-full accent-indigo-600"
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="text-xs text-slate-500">Welton Eq. (1.3.14)</div>
            <div className="mt-1 font-mono text-lg font-bold text-indigo-700">
              {lamb.frequencyMHz.toFixed(0)} MHz
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="text-xs text-slate-500">Observed 2S₁/₂ − 2P₁/₂ (p. 13)</div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900">1057 MHz</div>
          </div>
        </div>
      </div>

      {/* Casimir Force */}
      <div className="rounded-2xl border border-teal-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900">
            Lab 3B: Casimir Force Between Parallel Plates
          </h3>
          <div className="flex flex-wrap gap-1">
            <SourceBadge
              citation={{
                book: "GK",
                chapter: 2,
                section: "2.6",
                equation: "(2.182)",
                page: "33",
              }}
            />
            <SourceBadge
              citation={{
                book: "Meystre",
                chapter: 7,
                section: "7.5",
                equation: "(7.134)",
                page: "223",
              }}
            />
          </div>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Conducting plates restrict allowed vacuum modes, creating an attractive Casimir pressure{" "}
          <MathInline tex="P(d) = -\frac{\pi^2 \hbar c}{240\, d^4}" /> that grows rapidly as{" "}
          <MathInline tex="d \to 0" />.
        </p>

        <div className="mt-4 space-y-3">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="casimir-d">Plate separation d</label>
              <span className="font-mono text-amber-800">{distanceNm} nm</span>
            </div>
            <input
              id="casimir-d"
              type="range"
              min={50}
              max={1000}
              step={10}
              value={distanceNm}
              onChange={(e) => setDistanceNm(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-800">
              <label htmlFor="casimir-a">Plate area A</label>
              <span className="font-mono text-amber-800">{areaCm2.toFixed(1)} cm²</span>
            </div>
            <input
              id="casimir-a"
              type="range"
              min={0.1}
              max={10}
              step={0.1}
              value={areaCm2}
              onChange={(e) => setAreaCm2(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-600"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-amber-50/70 p-3">
            <div className="text-xs text-amber-900/70">Casimir Pressure |P(d)|</div>
            <div className="mt-1 font-mono text-lg font-bold text-amber-900">
              {Math.abs(pressurePa) >= 1
                ? `${Math.abs(pressurePa).toFixed(2)} Pa`
                : `${(Math.abs(pressurePa) * 1e3).toFixed(2)} mPa`}
            </div>
          </div>
          <div className="rounded-xl bg-amber-50/70 p-3">
            <div className="text-xs text-amber-900/70">Attractive Force |F|</div>
            <div className="mt-1 font-mono text-lg font-bold text-amber-900">
              {Math.abs(forceN) >= 1e-3
                ? `${(Math.abs(forceN) * 1e3).toFixed(2)} mN`
                : `${(Math.abs(forceN) * 1e6).toFixed(2)} μN`}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

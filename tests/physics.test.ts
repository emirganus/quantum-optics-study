import { describe, expect, it } from "vitest";
import {
  casimirForce,
  casimirPressure,
  cavityAngularFrequency,
  cavityFieldPerPhoton,
  fockEnergy,
  runningWaveFockIntensityNormalized,
  standingWaveFockRmsNormalized,
  weltonLambShift2S,
  zeroPointEnergy,
} from "../src/lib/physics/radiation";
import {
  coherentDistribution,
  computePhotonStats,
  fockDistribution,
  thermalDistribution,
} from "../src/lib/physics/photonStats";
import {
  husimiQFock,
  squeezedQuadratureStds,
  squeezedVacuumDistribution,
  wignerCoherent,
  wignerFock,
  wignerSqueezedCoherent,
  wignerThermal,
} from "../src/lib/physics/wigner";
import {
  g2Coherent,
  g2ResonanceFluorescence,
  g2ThermalLorentzian,
  hongOuMandelCoincidence,
  machZehnderOutputs,
} from "../src/lib/physics/interferometry";
import {
  dampedAtomInversion,
  dampedCavityMeanN,
  jaynesCummingsInversion,
  jcTimescales,
  mollowTripletSpectrum,
  semiclassicalRabi,
  weisskopfWigner,
} from "../src/lib/physics/atomField";
import { HBAR } from "../src/lib/physics/constants";

describe("Photon number statistics & g^(2)(0) verification", () => {
  it("normalizes Fock, coherent, thermal, and squeezed vacuum distributions to 1", () => {
    const fock = computePhotonStats(fockDistribution(3, 40));
    const coherent = computePhotonStats(coherentDistribution(5, 80));
    const thermal = computePhotonStats(thermalDistribution(4, 250));
    const squeezedVac = computePhotonStats(squeezedVacuumDistribution(1.0, 120));

    expect(fock.norm).toBeCloseTo(1, 10);
    expect(coherent.norm).toBeCloseTo(1, 10);
    expect(thermal.norm).toBeCloseTo(1, 10);
    expect(squeezedVac.norm).toBeCloseTo(1, 8);
    expect(squeezedVac.meanN).toBeCloseTo(Math.pow(Math.sinh(1.0), 2), 6);
  });

  it("gives g^(2)(0) = 1 and Mandel Q = 0 for a coherent state", () => {
    for (const nBar of [0.5, 2, 5, 12]) {
      const stats = computePhotonStats(coherentDistribution(nBar, 120));
      expect(stats.meanN).toBeCloseTo(nBar, 8);
      expect(stats.varianceN).toBeCloseTo(nBar, 8);
      expect(stats.mandelQ).toBeCloseTo(0, 8);
      expect(stats.g2Zero).toBeCloseTo(1, 8);
    }
  });

  it("gives g^(2)(0) = 2 and Mandel Q = nBar for a single-mode thermal state", () => {
    for (const nBar of [0.5, 2, 4]) {
      const stats = computePhotonStats(thermalDistribution(nBar, 300));
      expect(stats.meanN).toBeCloseTo(nBar, 6);
      expect(stats.varianceN).toBeCloseTo(nBar * nBar + nBar, 5);
      expect(stats.mandelQ).toBeCloseTo(nBar, 5);
      expect(stats.g2Zero).toBeCloseTo(2, 5);
    }
  });

  it("gives g^(2)(0) = 0 for a single-photon Fock state |1> and 1 - 1/n for |n>", () => {
    const singlePhoton = computePhotonStats(fockDistribution(1, 10));
    expect(singlePhoton.meanN).toBe(1);
    expect(singlePhoton.varianceN).toBe(0);
    expect(singlePhoton.mandelQ).toBe(-1);
    expect(singlePhoton.g2Zero).toBe(0);

    for (const n of [2, 3, 5, 10]) {
      const stats = computePhotonStats(fockDistribution(n, 20));
      expect(stats.g2Zero).toBeCloseTo(1 - 1 / n, 10);
      expect(stats.mandelQ).toBeCloseTo(-1, 10);
    }
  });
});

describe("Chapter 1: Field quantization, vacuum fluctuations, Lamb shift & Casimir force", () => {
  it("satisfies E_n = (n + 1/2) hbar nu and nonzero zero-point energy E_0 = (1/2) hbar nu", () => {
    const nu = cavityAngularFrequency(1, 1e-3);
    expect(zeroPointEnergy(nu)).toBeCloseTo(0.5 * HBAR * nu, 30);
    expect(fockEnergy(4, nu)).toBeCloseTo(4.5 * HBAR * nu, 30);
  });

  it("yields nonzero vacuum field fluctuations at n = 0 (Eq. 1.1.15 & 1.2.21)", () => {
    expect(standingWaveFockRmsNormalized(0, 1, 0.5)).toBeCloseTo(1, 10);
    expect(standingWaveFockRmsNormalized(4, 1, 0.5)).toBeCloseTo(3, 10);
    expect(standingWaveFockRmsNormalized(5, 2, 0)).toBeCloseTo(0, 10);
    expect(runningWaveFockIntensityNormalized(0)).toBeCloseTo(1, 10);
    expect(runningWaveFockIntensityNormalized(3)).toBeCloseTo(7, 10);
  });

  it("computes positive cavity field per photon E_j (Eq. 1.1.17)", () => {
    const nu = cavityAngularFrequency(1, 1e-3);
    expect(cavityFieldPerPhoton(nu, 1e-9)).toBeGreaterThan(0);
  });

  it("reproduces Welton's ~1 GHz order-of-magnitude Lamb shift for H 2S (Eq. 1.3.14)", () => {
    const lamb = weltonLambShift2S();
    expect(lamb.frequencyMHz).toBeGreaterThan(500);
    expect(lamb.frequencyMHz).toBeLessThan(1500);
  });

  it("verifies Casimir pressure (~ -1.30 mPa at d = 1 um) and 1/d^4 scaling (G&K Eq. 2.182; Meystre Eq. 7.134)", () => {
    const p1 = casimirPressure(1e-6);
    const p2 = casimirPressure(2e-6);
    expect(p1).toBeLessThan(0);
    expect(p1).toBeCloseTo(-1.3001e-3, 5);
    expect(p1 / p2).toBeCloseTo(16, 10);
    expect(casimirForce(1e-6, 1e-4)).toBeCloseTo(p1 * 1e-4, 12);
  });
});

describe("Chapters 2 & 3: Squeezed states & Wigner-Weyl / Husimi Q distributions", () => {
  it("satisfies minimum uncertainty Delta X_1 * Delta X_2 = 1/4 for squeezed state at theta = 0", () => {
    const sq = squeezedQuadratureStds(0.8, 0);
    expect(sq.deltaX1).toBeCloseTo(0.5 * Math.exp(-0.8), 10);
    expect(sq.deltaX2).toBeCloseTo(0.5 * Math.exp(0.8), 10);
    expect(sq.product).toBeCloseTo(0.25, 10);
  });

  it("normalizes 2D Wigner functions to 1 and shows negativity for Fock |1>", () => {
    const integrate2D = (fn: (x: number, p: number) => number, limit = 6, steps = 80) => {
      const h = (2 * limit) / steps;
      let sum = 0;
      for (let i = 0; i < steps; i++) {
        const x = -limit + (i + 0.5) * h;
        for (let j = 0; j < steps; j++) {
          const p = -limit + (j + 0.5) * h;
          sum += fn(x, p);
        }
      }
      return sum * h * h;
    };

    expect(integrate2D((x, p) => wignerFock(1, x, p))).toBeCloseTo(1, 3);
    expect(integrate2D((x, p) => wignerCoherent(1.2, -0.5, x, p))).toBeCloseTo(1, 3);
    expect(integrate2D((x, p) => wignerThermal(1.5, x, p), 9, 90)).toBeCloseTo(1, 2);
    expect(integrate2D((x, p) => wignerSqueezedCoherent(0.5, 0, 0.7, 0.4, x, p), 8, 90)).toBeCloseTo(1, 2);

    // Fock |1> has W_1(0, 0) = -1/pi < 0, while Husimi Q_1(0, 0) = 0 >= 0
    expect(wignerFock(1, 0, 0)).toBeCloseTo(-1 / Math.PI, 10);
    expect(husimiQFock(1, 0, 0)).toBe(0);
  });
});

describe("Chapter 4: Mach-Zehnder, Hong-Ou-Mandel & g^(2)(tau)", () => {
  it("conserves probability in Mach-Zehnder interferometer with unit visibility at R = 0.5", () => {
    for (const phi of [0, Math.PI / 3, Math.PI / 2, Math.PI]) {
      const out = machZehnderOutputs(phi, 0.5);
      expect(out.pD1 + out.pD2).toBeCloseTo(1, 10);
      expect(out.visibility).toBeCloseTo(1, 10);
    }
    expect(machZehnderOutputs(0, 0.5).pD1).toBeCloseTo(0, 10);
    expect(machZehnderOutputs(0, 0.5).pD2).toBeCloseTo(1, 10);
  });

  it("produces complete Hong-Ou-Mandel dip P_11(0) = 0 for a 50:50 beam splitter", () => {
    expect(hongOuMandelCoincidence(0, 1, 0.5)).toBeCloseTo(0, 10);
    expect(hongOuMandelCoincidence(10, 1, 0.5)).toBeCloseTo(0.5, 8);
  });

  it("verifies g^(2)(tau) limits for coherent, thermal, and single-atom resonance fluorescence", () => {
    expect(g2Coherent()).toBe(1);
    expect(g2ThermalLorentzian(0, 1)).toBeCloseTo(2, 10);
    expect(g2ThermalLorentzian(20, 1)).toBeCloseTo(1, 8);
    expect(g2ResonanceFluorescence(0, 4, 1)).toBeCloseTo(0, 10);
    expect(g2ResonanceFluorescence(30, 4, 1)).toBeCloseTo(1, 6);
  });
});

describe("Chapters 5, 6, 8 & 10: Rabi, Jaynes-Cummings, Master Equation & Mollow Triplet", () => {
  it("conserves atomic probability in semiclassical Rabi oscillations and peaks at 1 on resonance", () => {
    const res = semiclassicalRabi(Math.PI / 2, 2, 0);
    expect(res.pExcited).toBeCloseTo(1, 10);
    expect(res.pExcited + res.pGround).toBeCloseTo(1, 10);
    const detuned = semiclassicalRabi(1.2, 2, 3);
    expect(detuned.pExcited + detuned.pGround).toBeCloseTo(1, 10);
    expect(detuned.pExcited).toBeLessThan(1);
  });

  it("shows Jaynes-Cummings collapse and revival for a coherent field", () => {
    const g = 1;
    const nBar = 16;
    const { tRevival } = jcTimescales(g, nBar);
    expect(jaynesCummingsInversion(0, g, "coherent", nBar)).toBeCloseTo(1, 8);
    // In the collapse region (t ~ tRevival / 2), |W(t)| is very small
    const wCollapsed = Math.abs(jaynesCummingsInversion(tRevival / 2, g, "coherent", nBar));
    expect(wCollapsed).toBeLessThan(0.05);
    // Near tRevival, oscillations revive strongly
    let maxRevival = 0;
    for (let dt = -2; dt <= 2; dt += 0.05) {
      maxRevival = Math.max(
        maxRevival,
        Math.abs(jaynesCummingsInversion(tRevival + dt, g, "coherent", nBar))
      );
    }
    expect(maxRevival).toBeGreaterThan(0.35);
    expect(weisskopfWigner(0, 1).pExcited).toBe(1);
  });

  it("thermalizes damped cavity and damped atom to exact master-equation steady states", () => {
    expect(dampedCavityMeanN(0, 5, 2, 1)).toBe(5);
    expect(dampedCavityMeanN(20, 5, 2, 1)).toBeCloseTo(2, 6);
    expect(dampedAtomInversion(20, 1, 0, 1).w).toBeCloseTo(-1, 6);
    expect(dampedAtomInversion(20, 1, 0.5, 1).wSteadyState).toBeCloseTo(-0.5, 10);
  });

  it("gives the 3:1 central-to-sideband peak height ratio in the strong-field Mollow triplet", () => {
    const omegaR = 40;
    const gamma = 1;
    const centerHeight = mollowTripletSpectrum(0, omegaR, gamma);
    const sidebandHeight = mollowTripletSpectrum(omegaR, omegaR, gamma);
    expect(centerHeight / sidebandHeight).toBeCloseTo(3, 1);
  });
});

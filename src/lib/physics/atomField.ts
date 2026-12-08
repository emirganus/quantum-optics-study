import {
  coherentDistribution,
  fockDistribution,
  thermalDistribution,
} from "./photonStats";

/**
 * Atom-field interactions:
 * - Semiclassical Rabi oscillations (S&Z Ch. 5.2, Eqs. 5.2.16-5.2.23)
 * - Jaynes-Cummings collapse & revival (S&Z Ch. 6.2, Eqs. 6.2.18-6.2.20; G&K Ch. 4.5; Meystre Ch. 3)
 * - Weisskopf-Wigner spontaneous emission (S&Z Ch. 6.3; Meystre Ch. 5.1)
 * - Master equation damping (S&Z Ch. 8.2-8.3; Meystre Ch. 5.2)
 * - Mollow triplet resonance fluorescence spectrum (S&Z Ch. 10.2, Eqs. 10.2.17-10.2.18)
 */

export function semiclassicalRabi(
  t: number,
  omegaR: number,
  delta: number
): { pExcited: number; pGround: number; inversion: number; omegaGen: number } {
  const omegaGen = Math.sqrt(omegaR * omegaR + delta * delta);
  if (omegaGen === 0) {
    return { pExcited: 0, pGround: 1, inversion: -1, omegaGen: 0 };
  }
  const s = Math.sin((omegaGen * t) / 2);
  // Atom starting in ground state |b>: P_a(t) = (Omega_R / Omega)^2 sin^2(Omega t / 2)
  const pExcited = Math.pow(omegaR / omegaGen, 2) * s * s;
  const pGround = 1 - pExcited;
  return {
    pExcited,
    pGround,
    inversion: pExcited - pGround,
    omegaGen,
  };
}

/**
 * Jaynes-Cummings atomic inversion W(t) = P_a(t) - P_b(t) for an atom initially in
 * the excited state |a> interacting with a single quantized mode of coupling g and detuning delta:
 *   W(t) = sum_n P(n) * [ (delta^2 + 4 g^2 (n+1) cos(Omega_n t)) / Omega_n^2 ]
 * where Omega_n = sqrt(delta^2 + 4 g^2 (n+1)) (S&Z Ch. 6, Sec. 6.2, Eq. 6.2.20, p. 199).
 */
export function jaynesCummingsInversion(
  t: number,
  g: number,
  fieldType: "fock" | "coherent" | "thermal",
  nParam: number,
  delta = 0
): number {
  const nMax =
    fieldType === "fock"
      ? Math.max(10, Math.round(nParam) + 2)
      : fieldType === "coherent"
        ? Math.max(40, Math.ceil(nParam + 6 * Math.sqrt(nParam) + 15))
        : Math.max(80, Math.ceil(nParam * 12 + 30));

  const probs =
    fieldType === "fock"
      ? fockDistribution(Math.round(nParam), nMax)
      : fieldType === "coherent"
        ? coherentDistribution(nParam, nMax)
        : thermalDistribution(nParam, nMax);

  let w = 0;
  for (let n = 0; n < probs.length; n++) {
    const p = probs[n];
    if (p < 1e-14) continue;
    const rabiSq = 4 * g * g * (n + 1);
    const omegaNSq = delta * delta + rabiSq;
    const omegaN = Math.sqrt(omegaNSq);
    w += p * ((delta * delta + rabiSq * Math.cos(omegaN * t)) / omegaNSq);
  }
  return w;
}

/**
 * Approximate Jaynes-Cummings collapse time t_c ~ 1 / g and first revival time
 * t_R = 2 pi sqrt(nBar) / g on resonance (S&Z Ch. 6.2; G&K Ch. 4.5, Eq. 4.104).
 */
export function jcTimescales(g: number, nBar: number): { tCollapse: number; tRevival: number } {
  return {
    tCollapse: 1 / g,
    tRevival: (2 * Math.PI * Math.sqrt(Math.max(1, nBar))) / g,
  };
}

/**
 * Weisskopf-Wigner spontaneous emission: exponential decay P_a(t) = exp(-Gamma t)
 * and normalized Lorentzian emission spectrum S(delta) = (Gamma / (2 pi)) / (delta^2 + (Gamma/2)^2).
 */
export function weisskopfWigner(
  t: number,
  gamma: number
): { pExcited: number } {
  return { pExcited: Math.exp(-gamma * Math.max(0, t)) };
}

export function lorentzianSpectrum(detuning: number, gamma: number): number {
  const half = gamma / 2;
  return (half / Math.PI) / (detuning * detuning + half * half);
}

/**
 * Damped cavity mode mean photon number <n(t)> from master equation (S&Z Eq. 8.3.2, p. 255):
 *   d<n>/dt = -kappa * (<n> - n_th)  =>  <n(t)> = n_th + (n_0 - n_th) exp(-kappa t).
 */
export function dampedCavityMeanN(
  t: number,
  n0: number,
  nTh: number,
  kappa: number
): number {
  return nTh + (n0 - nTh) * Math.exp(-kappa * Math.max(0, t));
}

/**
 * Damped two-level atom inversion W(t) = <sigma_z(t)> in a thermal reservoir (S&Z Eq. 8.2.8, p. 252):
 *   dW/dt = -Gamma * (2 n_th + 1) * W - Gamma
 *   => W_ss = -1 / (2 n_th + 1),  W(t) = W_ss + (W_0 - W_ss) exp(-Gamma (2 n_th + 1) t).
 */
export function dampedAtomInversion(
  t: number,
  w0: number,
  nTh: number,
  gamma: number
): { w: number; wSteadyState: number } {
  const rate = gamma * (2 * nTh + 1);
  const wSteadyState = -1 / (2 * nTh + 1);
  const w = wSteadyState + (w0 - wSteadyState) * Math.exp(-rate * Math.max(0, t));
  return { w, wSteadyState };
}

/**
 * Strong-field Mollow triplet inelastic resonance fluorescence spectrum (S&Z Ch. 10.2,
 * Eqs. 10.2.17-10.2.18, p. 297) for resonant driving Omega_R >> Gamma:
 *   Central peak at delta = 0: HWHM = Gamma/2, weight = 1/2
 *   Sidebands at delta = +/- Omega_R: HWHM = 3*Gamma/4, weight = 1/4 each
 * Peak height ratio at omega = omega_L and omega_L +/- Omega_R is (1/2)/(Gamma/2) : (1/4)/(3Gamma/4) = 3 : 1
 * (so Sideband : Central : Sideband = 1 : 3 : 1!).
 */
export function mollowTripletSpectrum(
  deltaOmega: number,
  omegaR: number,
  gamma: number
): number {
  const gCenter = gamma / 2;
  const gSide = (3 * gamma) / 4;
  const center = (0.5 / Math.PI) * (gCenter / (deltaOmega * deltaOmega + gCenter * gCenter));
  const left =
    (0.25 / Math.PI) *
    (gSide / ((deltaOmega + omegaR) * (deltaOmega + omegaR) + gSide * gSide));
  const right =
    (0.25 / Math.PI) *
    (gSide / ((deltaOmega - omegaR) * (deltaOmega - omegaR) + gSide * gSide));
  return center + left + right;
}

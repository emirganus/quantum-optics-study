/**
 * Beam splitters, Mach-Zehnder interferometry, Hong-Ou-Mandel two-photon interference,
 * and first/second-order quantum coherence functions g^(1)(tau) and g^(2)(tau).
 *
 * References: S&Z Ch. 4 & Ch. 10.6; G&K Ch. 5, Ch. 6, Ch. 9.2.
 */

/**
 * Ideal Mach-Zehnder interferometer with two identical beam splitters of reflectivity R
 * (T = 1 - R) and internal relative phase shift phi.
 * For 50:50 beam splitters (R = T = 0.5):
 *   P_D1(phi) = cos^2(phi / 2),  P_D2(phi) = sin^2(phi / 2).
 */
export function machZehnderOutputs(
  phi: number,
  reflectivity = 0.5
): { pD1: number; pD2: number; visibility: number } {
  const R = reflectivity;
  const T = 1 - R;
  // General two-BS MZI with input in port 1:
  // a_out1 = (T e^{i phi} - R) a_in,  a_out2 = i sqrt(RT) (e^{i phi} + 1) a_in
  const pD1 = T * T + R * R - 2 * R * T * Math.cos(phi);
  const pD2 = 2 * R * T * (1 + Math.cos(phi));
  const pMax = 4 * R * T;
  const pMin = 0;
  const visibility = pMax + pMin > 0 ? (pMax - pMin) / (pMax + pMin) : 0;
  return { pD1, pD2, visibility };
}

/**
 * Hong-Ou-Mandel (HOM) two-photon coincidence probability for two indistinguishable
 * single photons entering opposite ports of a beam splitter of reflectivity R (T = 1 - R)
 * with relative arrival time delay deltaTau and Gaussian wave-packet coherence time tauC:
 *   P_11(deltaTau) = R^2 + T^2 - 2 R T * exp(-(deltaTau / tauC)^2)
 * For a 50:50 beam splitter (R = T = 0.5):
 *   P_11(0) = 0 (complete Hong-Ou-Mandel dip),  P_11(infinity) = 0.5.
 */
export function hongOuMandelCoincidence(
  deltaTau: number,
  tauC: number,
  reflectivity = 0.5
): number {
  const R = reflectivity;
  const T = 1 - R;
  const overlap = Math.exp(-Math.pow(deltaTau / tauC, 2));
  return R * R + T * T - 2 * R * T * overlap;
}

/**
 * Second-order correlation function g^(2)(tau) for a coherent (ideal laser) field:
 *   g^(2)(tau) = 1 for all tau.
 */
export function g2Coherent(): number {
  return 1;
}

/**
 * Second-order correlation function g^(2)(tau) for chaotic / thermal light with
 * Lorentzian spectrum (HWHM gamma):
 *   g^(2)(tau) = 1 + |g^(1)(tau)|^2 = 1 + exp(-2 * gamma * |tau|)
 * Gives g^(2)(0) = 2 (photon bunching) and g^(2)(infinity) = 1.
 */
export function g2ThermalLorentzian(tau: number, gamma: number): number {
  return 1 + Math.exp(-2 * gamma * Math.abs(tau));
}

/**
 * Second-order correlation function g^(2)(tau) for resonance fluorescence from a single
 * resonantly driven two-level atom (Rabi frequency omegaR, spontaneous decay rate gamma)
 * (S&Z Ch. 10, Sec. 10.6, p. 306):
 *   g^(2)(0) = 0 (perfect photon antibunching), g^(2)(infinity) = 1.
 */
export function g2ResonanceFluorescence(
  tau: number,
  omegaR: number,
  gamma: number
): number {
  const t = Math.abs(tau);
  const decay = Math.exp((-0.75 * gamma) * t);
  const disc = omegaR * omegaR - (gamma * gamma) / 16;

  if (disc > 1e-12) {
    const mu = Math.sqrt(disc);
    return 1 - decay * (Math.cos(mu * t) + ((0.75 * gamma) / mu) * Math.sin(mu * t));
  } else if (disc < -1e-12) {
    const mu = Math.sqrt(-disc);
    return 1 - decay * (Math.cosh(mu * t) + ((0.75 * gamma) / mu) * Math.sinh(mu * t));
  } else {
    return 1 - decay * (1 + 0.75 * gamma * t);
  }
}

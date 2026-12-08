import {
  BOHR_RADIUS,
  C_LIGHT,
  E_CHARGE,
  EPSILON_0,
  HBAR,
  M_ELECTRON,
} from "./constants";

/**
 * 1D cavity mode wavenumber k_j = j * pi / L (Ch. 1, Sec. 1.1.1, p. 3).
 */
export function cavityWaveNumber(j: number, lengthMeters: number): number {
  if (j < 1 || !Number.isInteger(j)) {
    throw new Error("Mode index j must be a positive integer.");
  }
  if (lengthMeters <= 0) {
    throw new Error("Cavity length L must be positive.");
  }
  return (j * Math.PI) / lengthMeters;
}

/**
 * 1D cavity eigenfrequency nu_j = j * pi * c / L (Ch. 1, Sec. 1.1.1, p. 3).
 * Note: Scully & Zubairy denote angular frequency by nu (not omega).
 */
export function cavityAngularFrequency(j: number, lengthMeters: number): number {
  return cavityWaveNumber(j, lengthMeters) * C_LIGHT;
}

/**
 * Single-photon electric field amplitude in a 1D cavity:
 * E_j = sqrt(hbar * nu_j / (epsilon_0 * V)) (Ch. 1, Sec. 1.1.2, Eq. 1.1.17, p. 5).
 */
export function cavityFieldPerPhoton(
  nuJ: number,
  volumeCubicMeters: number
): number {
  if (nuJ <= 0 || volumeCubicMeters <= 0) {
    throw new Error("Frequency and volume must be positive.");
  }
  return Math.sqrt((HBAR * nuJ) / (EPSILON_0 * volumeCubicMeters));
}

/**
 * Fock state energy eigenvalue E_n = (n + 1/2) * hbar * nu (Ch. 1, Sec. 1.2, Eq. 1.2.10, p. 10).
 */
export function fockEnergy(n: number, nu: number): number {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error("Photon number n must be a non-negative integer.");
  }
  return (n + 0.5) * HBAR * nu;
}

/**
 * Zero-point energy E_0 = (1/2) * hbar * nu (Ch. 1, Sec. 1.2, Eq. 1.2.9, p. 9).
 */
export function zeroPointEnergy(nu: number): number {
  return fockEnergy(0, nu);
}

/**
 * For a single 1D cavity standing-wave mode E_x(z,t) = E_j (a e^{-i nu t} + a^dag e^{i nu t}) sin(k_j z)
 * (Ch. 1, Sec. 1.1.2, Eq. 1.1.15, p. 5):
 *   <n | E_x(z,t) | n> = 0
 *   <n | E_x(z,t)^2 | n> = E_j^2 * (2n + 1) * sin^2(k_j z)
 * Returns the dimensionless RMS fluctuation Delta E_x(z) / E_j = sqrt(2n + 1) * |sin(k_j z)|.
 */
export function standingWaveFockRmsNormalized(
  n: number,
  j: number,
  zOverL: number
): number {
  return Math.sqrt(2 * n + 1) * Math.abs(Math.sin(j * Math.PI * zOverL));
}

/**
 * Running-wave single-mode Fock state intensity expectation value:
 * <n | E^2 | n> = 2 |E_k|^2 (n + 1/2) (Ch. 1, Sec. 1.2, Eq. 1.2.21, p. 11).
 * Returns <n | E^2 | n> / |E_k|^2.
 */
export function runningWaveFockIntensityNormalized(n: number): number {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error("Photon number n must be a non-negative integer.");
  }
  return 2 * (n + 0.5);
}

/**
 * Welton's heuristic Lamb shift for the 2S_{1/2} state of atomic hydrogen
 * (Ch. 1, Sec. 1.3, Eq. 1.3.14, p. 16).
 *
 * <Delta V> = (4/3) * (e^2 / (4 pi eps_0)) * (e^2 / (4 pi eps_0 hbar c))
 *             * (hbar / (m c))^2 * (1 / (8 pi a_0^3)) * ln(k_max / k_min)
 *
 * With Scully & Zubairy's default cutoffs k_min = pi / a_0 and k_max = m c / hbar,
 * k_max / k_min = (4 eps_0 hbar c) / e^2 = 1 / (pi * alpha).
 * Returns energy shift in Joules and frequency shift Delta_nu = <Delta V> / (2 pi hbar) in MHz.
 */
export function weltonLambShift2S(cutoffRatio?: number): {
  energyJoules: number;
  frequencyMHz: number;
  defaultCutoffRatio: number;
} {
  const defaultRatio = (4 * EPSILON_0 * HBAR * C_LIGHT) / (E_CHARGE * E_CHARGE);
  const ratio = cutoffRatio ?? defaultRatio;
  if (ratio <= 1) {
    throw new Error("Cutoff ratio k_max / k_min must be greater than 1.");
  }
  const coulombFactor = (E_CHARGE * E_CHARGE) / (4 * Math.PI * EPSILON_0);
  const alpha = coulombFactor / (HBAR * C_LIGHT);
  const comptonReduced = HBAR / (M_ELECTRON * C_LIGHT);
  const psi2S0Sq = 1 / (8 * Math.PI * Math.pow(BOHR_RADIUS, 3));

  const energyJoules =
    (4 / 3) *
    coulombFactor *
    alpha *
    comptonReduced *
    comptonReduced *
    psi2S0Sq *
    Math.log(ratio);

  const frequencyMHz = energyJoules / (2 * Math.PI * HBAR) / 1e6;
  return { energyJoules, frequencyMHz, defaultCutoffRatio: defaultRatio };
}

/**
 * [Supplemental — Beyond Scully & Zubairy Ch. 1 derivation]
 * Casimir pressure between two parallel, infinite, perfectly conducting plates
 * separated by distance d:
 *   P(d) = F / A = - (pi^2 * hbar * c) / (240 * d^4)
 * Negative sign denotes an attractive force.
 */
export function casimirPressure(distanceMeters: number): number {
  if (distanceMeters <= 0) {
    throw new Error("Plate separation d must be positive.");
  }
  return (
    -(Math.PI * Math.PI * HBAR * C_LIGHT) /
    (240 * Math.pow(distanceMeters, 4))
  );
}

/**
 * [Supplemental] Casimir force F = P(d) * A in Newtons.
 */
export function casimirForce(
  distanceMeters: number,
  areaSquareMeters: number
): number {
  if (areaSquareMeters <= 0) {
    throw new Error("Plate area A must be positive.");
  }
  return casimirPressure(distanceMeters) * areaSquareMeters;
}

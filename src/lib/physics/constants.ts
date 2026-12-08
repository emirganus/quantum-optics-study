/**
 * Fundamental physical constants in SI units, matching the SI convention
 * used throughout Scully & Zubairy, "Quantum Optics" (Cambridge, 1997).
 */
export const HBAR = 1.054571817e-34; // J·s
export const H_PLANCK = 2 * Math.PI * HBAR; // J·s
export const C_LIGHT = 2.99792458e8; // m/s
export const EPSILON_0 = 8.8541878128e-12; // F/m
export const MU_0 = 1 / (EPSILON_0 * C_LIGHT * C_LIGHT); // H/m
export const E_CHARGE = 1.602176634e-19; // C
export const M_ELECTRON = 9.1093837015e-31; // kg
export const BOHR_RADIUS =
  (4 * Math.PI * EPSILON_0 * HBAR * HBAR) / (M_ELECTRON * E_CHARGE * E_CHARGE); // m (p. 15)
export const FINE_STRUCTURE =
  (E_CHARGE * E_CHARGE) / (4 * Math.PI * EPSILON_0 * HBAR * C_LIGHT); // dimensionless ~1/137.036

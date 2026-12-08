/**
 * Wigner-Weyl quasi-probability distributions W(x, p), Husimi Q-functions,
 * and squeezed-state photon/quadrature statistics.
 *
 * Phase-space coordinates: alpha = (x + i p) / sqrt(2), so d^2 alpha = (1/2) dx dp
 * and normalization is \iint W(x, p) dx dp = 1.
 * References: S&Z Ch. 2.7 & Ch. 3.2-3.3; G&K Ch. 3.7 & Ch. 7.1; Meystre Ch. 2.3.3 & 2.5.
 */

export function laguerre(n: number, x: number): number {
  if (n === 0) return 1;
  if (n === 1) return 1 - x;
  let lPrev = 1;
  let lCurr = 1 - x;
  for (let k = 2; k <= n; k++) {
    const lNext = ((2 * k - 1 - x) * lCurr - (k - 1) * lPrev) / k;
    lPrev = lCurr;
    lCurr = lNext;
  }
  return lCurr;
}

/**
 * Wigner function of a Fock state |n>:
 *   W_n(x, p) = ((-1)^n / pi) * exp(-(x^2 + p^2)) * L_n(2(x^2 + p^2))
 * Negative regions for n >= 1 are a direct signature of nonclassicality.
 */
export function wignerFock(n: number, x: number, p: number): number {
  const r2 = x * x + p * p;
  const sign = n % 2 === 0 ? 1 : -1;
  return (sign / Math.PI) * Math.exp(-r2) * laguerre(n, 2 * r2);
}

/**
 * Wigner function of a coherent state |alpha> with alpha = alphaRe + i * alphaIm:
 *   x0 = sqrt(2) * alphaRe, p0 = sqrt(2) * alphaIm
 *   W_alpha(x, p) = (1 / pi) * exp(-((x - x0)^2 + (p - p0)^2))
 */
export function wignerCoherent(
  alphaRe: number,
  alphaIm: number,
  x: number,
  p: number
): number {
  const dx = x - Math.SQRT2 * alphaRe;
  const dp = p - Math.SQRT2 * alphaIm;
  return (1 / Math.PI) * Math.exp(-(dx * dx + dp * dp));
}

/**
 * Wigner function of a single-mode thermal state with mean photon number nBar:
 *   W_th(x, p) = 1 / (pi * (2 nBar + 1)) * exp(-(x^2 + p^2) / (2 nBar + 1))
 */
export function wignerThermal(nBar: number, x: number, p: number): number {
  const width = 2 * nBar + 1;
  return (1 / (Math.PI * width)) * Math.exp(-(x * x + p * p) / width);
}

/**
 * Wigner function of a squeezed coherent state |alpha, xi> with xi = r e^{i theta}:
 * Squeezed along angle theta/2 by factor e^{-r} and anti-squeezed perpendicularly by e^{+r}.
 */
export function wignerSqueezedCoherent(
  alphaRe: number,
  alphaIm: number,
  r: number,
  theta: number,
  x: number,
  p: number
): number {
  const dx = x - Math.SQRT2 * alphaRe;
  const dp = p - Math.SQRT2 * alphaIm;
  const phi = theta / 2;
  const c = Math.cos(phi);
  const s = Math.sin(phi);
  const u = dx * c + dp * s;
  const v = -dx * s + dp * c;
  const e2r = Math.exp(2 * r);
  const em2r = Math.exp(-2 * r);
  return (1 / Math.PI) * Math.exp(-(u * u * e2r + v * v * em2r));
}

/**
 * Husimi Q-function Q(x, p) = (1 / (2 pi)) <alpha | rho | alpha> normalized in (x, p)
 * for a Fock state |n>: Q_n(x, p) = (1 / (2 pi n!)) * ((x^2 + p^2)/2)^n * exp(-(x^2 + p^2)/2).
 * Always non-negative!
 */
export function husimiQFock(n: number, x: number, p: number): number {
  const alphaSq = (x * x + p * p) / 2;
  let fact = 1;
  for (let k = 2; k <= n; k++) fact *= k;
  return (1 / (2 * Math.PI * fact)) * Math.pow(alphaSq, n) * Math.exp(-alphaSq);
}

/**
 * Quadrature standard deviations Delta X_1 and Delta X_2 (S&Z Ch. 2.7, Eq. 2.7.14)
 * for squeezed state with squeeze parameter r >= 0 and squeeze angle theta.
 * In S&Z normalization, [X_1, X_2] = i/2 => Heisenberg bound is Delta X_1 * Delta X_2 >= 1/4.
 */
export function squeezedQuadratureStds(
  r: number,
  theta: number
): { deltaX1: number; deltaX2: number; product: number; squeezingDb: number } {
  const cosT = Math.cos(theta);
  const varX1 = 0.25 * (Math.cosh(2 * r) - Math.sinh(2 * r) * cosT);
  const varX2 = 0.25 * (Math.cosh(2 * r) + Math.sinh(2 * r) * cosT);
  const deltaX1 = Math.sqrt(Math.max(0, varX1));
  const deltaX2 = Math.sqrt(Math.max(0, varX2));
  const squeezingDb = -10 * Math.log10(Math.exp(-2 * r));
  return {
    deltaX1,
    deltaX2,
    product: deltaX1 * deltaX2,
    squeezingDb,
  };
}

/**
 * Squeezed vacuum |0, r> photon number distribution P(n):
 * Only EVEN photon numbers are populated (two-photon pair creation)!
 *   P(2k) = ((2k)! / (2^k k!)^2) * (tanh r)^(2k) / cosh r,  P(2k+1) = 0
 * Mean photon number <n> = sinh^2(r).
 */
export function squeezedVacuumDistribution(r: number, nMax: number): number[] {
  const probs = new Array<number>(nMax + 1).fill(0);
  const sechR = 1 / Math.cosh(r);
  const tanhSq = Math.pow(Math.tanh(r), 2);
  let coeff = 1; // (2k)! / (2^k k!)^2, computed iteratively: coeff_k = coeff_{k-1} * (2k - 1) / (2k)
  let tanhPow = 1;

  for (let k = 0; 2 * k <= nMax; k++) {
    if (k > 0) {
      coeff *= (2 * k - 1) / (2 * k);
      tanhPow *= tanhSq;
    }
    probs[2 * k] = sechR * coeff * tanhPow;
  }
  return probs;
}

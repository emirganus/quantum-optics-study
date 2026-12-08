/**
 * Photon number distributions P(n) and statistical moments for fundamental
 * single-mode states of the radiation field:
 * - Fock (number) state |n_0> (Ch. 1, Sec. 1.2, p. 10)
 * - Coherent state |alpha> with nBar = |alpha|^2 (Ch. 2, Sec. 2.2, p. 51)
 * - Single-mode thermal state with mean photon number nBar (Ch. 1 / Ch. 3)
 */

export interface PhotonStatsSummary {
  norm: number;
  meanN: number;
  meanNSquared: number;
  varianceN: number;
  deltaN: number;
  mandelQ: number;
  g2Zero: number;
}

/**
 * Fock state |n0>: P(n) = delta_{n, n0}.
 */
export function fockDistribution(n0: number, nMax: number): number[] {
  if (n0 < 0 || !Number.isInteger(n0)) {
    throw new Error("Fock photon number n0 must be a non-negative integer.");
  }
  const probs = new Array<number>(nMax + 1).fill(0);
  if (n0 <= nMax) {
    probs[n0] = 1;
  }
  return probs;
}

/**
 * Coherent state |alpha> with mean photon number nBar = |alpha|^2:
 *   P(n) = exp(-nBar) * nBar^n / n!
 * Computed via stable recurrence P(n) = P(n-1) * nBar / n to avoid factorial overflow.
 */
export function coherentDistribution(nBar: number, nMax: number): number[] {
  if (nBar < 0) {
    throw new Error("Mean photon number nBar must be non-negative.");
  }
  const probs = new Array<number>(nMax + 1).fill(0);
  if (nBar === 0) {
    probs[0] = 1;
    return probs;
  }
  // Use log-space for large nBar to prevent underflow of exp(-nBar)
  let logFact = 0;
  for (let n = 0; n <= nMax; n++) {
    if (n > 0) logFact += Math.log(n);
    probs[n] = Math.exp(-nBar + n * Math.log(nBar) - logFact);
  }
  return probs;
}

/**
 * Single-mode thermal (Bose-Einstein) state with mean photon number nBar:
 *   P(n) = nBar^n / (1 + nBar)^(n + 1)
 */
export function thermalDistribution(nBar: number, nMax: number): number[] {
  if (nBar < 0) {
    throw new Error("Mean photon number nBar must be non-negative.");
  }
  const probs = new Array<number>(nMax + 1).fill(0);
  if (nBar === 0) {
    probs[0] = 1;
    return probs;
  }
  const ratio = nBar / (1 + nBar);
  let p = 1 / (1 + nBar);
  for (let n = 0; n <= nMax; n++) {
    probs[n] = p;
    p *= ratio;
  }
  return probs;
}

/**
 * Computes statistical moments from a discrete photon-number distribution P(n):
 * - norm = sum P(n)
 * - meanN = <n>
 * - varianceN = <n^2> - <n>^2
 * - mandelQ = (varianceN - <n>) / <n>
 * - g2Zero = <n(n-1)> / <n>^2
 */
export function computePhotonStats(probs: number[]): PhotonStatsSummary {
  let norm = 0;
  let meanN = 0;
  let meanNSquared = 0;
  let meanFactorial2 = 0;

  for (let n = 0; n < probs.length; n++) {
    const p = probs[n];
    norm += p;
    meanN += n * p;
    meanNSquared += n * n * p;
    meanFactorial2 += n * (n - 1) * p;
  }

  const varianceN = Math.max(0, meanNSquared - meanN * meanN);
  const deltaN = Math.sqrt(varianceN);
  const mandelQ = meanN > 0 ? (varianceN - meanN) / meanN : 0;
  const g2Zero = meanN > 0 ? meanFactorial2 / (meanN * meanN) : 0;

  return {
    norm,
    meanN,
    meanNSquared,
    varianceN,
    deltaN,
    mandelQ,
    g2Zero,
  };
}

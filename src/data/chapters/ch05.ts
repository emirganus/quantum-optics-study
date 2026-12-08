import type { ChapterData } from "@/types/study";
import { MIDTERM_CHAPTERS } from "../syllabus";

export const chapter05: ChapterData = {
  meta: MIDTERM_CHAPTERS[4],
  overview:
    "Chapter 5 treats a quantized two-level atom ($|a\\rangle, |b\\rangle$) driven by a **classical** monochromatic electromagnetic wave. Using the electric-dipole Hamiltonian and rotating-wave approximation (RWA), we solve the Schrödinger equation exactly to obtain Rabi oscillations, $\\pi$-pulses, and the optical Bloch equations for the atomic density matrix.",
  notationNotes: [
    {
      symbol: "|a\\rangle, |b\\rangle",
      meaning:
        "Upper (excited) and lower (ground) atomic energy eigenstates in S&Z with transition frequency $\\omega = (E_a - E_b)/\\hbar$ (G&K & Meystre write $|e\\rangle, |g\\rangle$).",
      citation: { book: "SZ", chapter: 5, section: "5.2", page: "151–153" },
    },
    {
      symbol: "\\Delta = \\omega - \\nu",
      meaning:
        "Atom-field detuning between atomic transition $\\omega$ and classical laser frequency $\\nu$.",
      citation: { book: "SZ", chapter: 5, section: "5.2", equation: "(5.2.16)", page: "153" },
    },
    {
      symbol: "\\Omega_R, \\Omega",
      meaning:
        "Resonant Rabi frequency $\\Omega_R = |\\wp_{ab}|\\mathscr{E}_0 / \\hbar$ and generalized Rabi frequency $\\Omega = \\sqrt{\\Omega_R^2 + \\Delta^2}$.",
      citation: { book: "SZ", chapter: 5, section: "5.2", equation: "(5.2.16)", page: "153" },
    },
  ],
  summarySections: [
    {
      id: "ch05-sec1",
      title: "5.1–5.2 Dipole Approximation, RWA & Semiclassical Rabi Oscillations",
      body:
        "Because optical wavelengths ($\\lambda \\sim 500\\text{ nm}$) are thousands of times larger than atomic dimensions ($a_0 \\sim 0.05\\text{ nm}$), the spatial variation $e^{i\\mathbf{k}\\cdot\\mathbf{r}} \\approx 1$ across the atom (electric-dipole approximation). The interaction Hamiltonian simplifies to $\\mathscr{H}_1 = -e\\mathbf{r}\\cdot\\mathbf{E}(t) = -\\wp_{ab}\\mathscr{E}_0\\cos(\\nu t)(|a\\rangle\\langle b| + |b\\rangle\\langle a|)$.",
      deepDive: [
        "Transforming to the interaction picture splits $\\cos(\\nu t) = \\frac{1}{2}(e^{i\\nu t} + e^{-i\\nu t})$ into slowly oscillating **co-rotating** terms $e^{\\pm i(\\omega - \\nu)t}$ (energy-conserving absorption/stimulated emission) and rapidly oscillating **counter-rotating** terms $e^{\\pm i(\\omega + \\nu)t}$. Near resonance ($|\\omega - \\nu| \\ll \\omega + \\nu$) and for $\\Omega_R \\ll \\omega$, the counter-rotating terms average rapidly to zero—this is the **Rotating-Wave Approximation (RWA)**.",
        "Under the RWA, the coupled probability amplitudes $c_a(t), c_b(t)$ solve exactly! Starting in $|b\\rangle$, the excited-state population oscillates coherently as $P_a(t) = \\frac{\\Omega_R^2}{\\Omega^2}\\sin^2(\\Omega t/2)$ with $\\Omega = \\sqrt{\\Omega_R^2 + \\Delta^2}$. On resonance ($\\Delta = 0$), complete population inversion occurs at a **$\\pi$-pulse** ($\\Omega_R t = \\pi$) and an equal superposition at a **$\\pi/2$-pulse** ($\\Omega_R t = \\pi/2$). Detuning makes the oscillations **faster** ($\\Omega > \\Omega_R$) but **shallower** ($P_{a,\\max} = \\Omega_R^2/\\Omega^2 < 1$).",
      ],
      keyTakeaways: [
        "Detuning $\\Delta \\neq 0$ ALWAYS increases the oscillation frequency ($\\Omega = \\sqrt{\\Omega_R^2 + \\Delta^2}$) while reducing the maximum excitation ($\\Omega_R^2 / \\Omega^2 < 1$).",
        "Semiclassical theory explains absorption, stimulated emission, and Rabi flopping—but it CANNOT explain spontaneous emission in vacuum (if $\\mathscr{E}_0 = 0$, $\\Omega_R = 0$ and an excited atom stays excited forever!).",
      ],
      citation: { book: "SZ", chapter: 5, section: "5.1–5.2", page: "146–158" },
      alsoIn: [
        { book: "GK", chapter: 4, section: "4.1–4.2", page: "74–82" },
        { book: "Meystre", chapter: 1, section: "1.3", page: "11–20" },
      ],
      equations: [
        {
          id: "eq-5-2-rabi",
          title: "Exact RWA Rabi Solution (Starting in Ground State |b⟩)",
          tex: "P_a(t) = |c_a(t)|^2 = \\frac{\\Omega_R^2}{\\Omega^2}\\sin^2\\!\\left(\\frac{\\Omega t}{2}\\right), \\qquad P_b(t) = 1 - P_a(t), \\qquad \\Omega = \\sqrt{\\Omega_R^2 + (\\omega - \\nu)^2}",
          explanation:
            "Probability is strictly conserved ($|c_a(t)|^2 + |c_b(t)|^2 = 1$, Eq. 5.2.23). On resonance ($\\Delta = 0$), $P_a(t) = \\sin^2(\\Omega_R t/2)$.",
          symbolBreakdown: [
            "$\\Omega_R = |\\wp_{ab}|\\mathscr{E}_0/\\hbar$: resonant Rabi frequency proportional to electric field amplitude $\\mathscr{E}_0$ (i.e., $\\sqrt{\\text{intensity}}$).",
            "Bloch vector (S&Z App. 5.B; Meystre Sec. 1.3.2): $\\dot{\\mathbf{R}} = \\mathbf{\\Omega}_{\\text{eff}} \\times \\mathbf{R}$ with $\\mathbf{\\Omega}_{\\text{eff}} = (-\\Omega_R, 0, \\Delta)$.",
          ],
          citation: { book: "SZ", chapter: 5, section: "5.2.1", equation: "(5.2.16)–(5.2.23)", page: "153" },
        },
      ],
    },
  ],
  derivations: [
    {
      id: "deriv-ch05-rabi",
      title: "Semiclassical Rabi Oscillations via Interaction Picture & RWA",
      subtitle:
        "Derive $P_a(t) = \\frac{\\Omega_R^2}{\\Omega^2}\\sin^2(\\Omega t/2)$ explicitly without skipping a step.",
      citation: { book: "SZ", chapter: 5, section: "5.2.1–5.2.2", page: "151–156" },
      alsoIn: [{ book: "GK", chapter: 4, section: "4.2", page: "77–80" }],
      steps: [
        {
          title: "Write the two-level Schrödinger equations in the interaction picture",
          explanation:
            "Expand $|\\psi(t)\\rangle = c_a(t)e^{-i\\omega_a t}|a\\rangle + c_b(t)e^{-i\\omega_b t}|b\\rangle$ with $\\omega = \\omega_a - \\omega_b$ and $\\mathscr{H}_1 = -\\hbar\\Omega_R\\cos(\\nu t)(|a\\rangle\\langle b| + |b\\rangle\\langle a|)$ (taking $\\wp_{ab}$ real, phase $\\phi = 0$):",
          tex: "\\dot{c}_a = i\\frac{\\Omega_R}{2}\\left(e^{i(\\omega - \\nu)t} + e^{i(\\omega + \\nu)t}\\right) c_b, \\qquad \\dot{c}_b = i\\frac{\\Omega_R}{2}\\left(e^{-i(\\omega - \\nu)t} + e^{-i(\\omega + \\nu)t}\\right) c_a",
          mathNote:
            "We wrote $\\cos(\\nu t) = \\frac{1}{2}(e^{i\\nu t} + e^{-i\\nu t})$ and used $i\\hbar\\dot{c}_a e^{-i\\omega_a t} = \\langle a|\\mathscr{H}_1|b\\rangle c_b e^{-i\\omega_b t}$.",
          citation: { book: "SZ", chapter: 5, section: "5.2.1", equation: "(5.2.9)–(5.2.10)", page: "152" },
        },
        {
          title: "Apply the Rotating-Wave Approximation (drop ω + ν terms)",
          explanation:
            "Drop the rapidly oscillating $e^{\\pm i(\\omega + \\nu)t}$ terms and denote detuning $\\Delta = \\omega - \\nu$:",
          tex: "\\dot{c}_a = i\\frac{\\Omega_R}{2} e^{i\\Delta t} c_b, \\qquad \\dot{c}_b = i\\frac{\\Omega_R}{2} e^{-i\\Delta t} c_a",
          citation: { book: "SZ", chapter: 5, section: "5.2.1", equation: "(5.2.11)–(5.2.12)", page: "152" },
        },
        {
          title: "Eliminate c_b to get a constant-coefficient 2nd-order ODE for c_a",
          explanation:
            "Differentiate $\\dot{c}_a = i\\frac{\\Omega_R}{2}e^{i\\Delta t}c_b$ once with respect to $t$ and substitute $\\dot{c}_b$ and $c_b = \\frac{2}{i\\Omega_R}e^{-i\\Delta t}\\dot{c}_a$:",
          tex: "\\ddot{c}_a = i\\Delta\\dot{c}_a + i\\frac{\\Omega_R}{2}e^{i\\Delta t}\\left(i\\frac{\\Omega_R}{2}e^{-i\\Delta t} c_a\\right) \\implies \\ddot{c}_a - i\\Delta\\dot{c}_a + \\frac{\\Omega_R^2}{4} c_a = 0",
          mathNote:
            "Trial solution $c_a(t) = e^{i\\lambda t}$ gives the characteristic quadratic $\\lambda^2 - \\Delta\\lambda - \\frac{\\Omega_R^2}{4} = 0 \\implies \\lambda_{\\pm} = \\frac{\\Delta \\pm \\sqrt{\\Delta^2 + \\Omega_R^2}}{2} = \\frac{\\Delta \\pm \\Omega}{2}$!",
          citation: { book: "SZ", chapter: 5, section: "5.2.1", equation: "(5.2.14)–(5.2.16)", page: "153" },
        },
        {
          title: "Apply initial conditions c_a(0) = 0, c_b(0) = 1",
          explanation:
            "From $c_a(0) = 0$, $c_a(t) = A e^{i\\Delta t/2}\\sin(\\Omega t/2)$. Matching $\\dot{c}_a(0) = i\\frac{\\Omega_R}{2} c_b(0) = i\\frac{\\Omega_R}{2}$ fixes $A(\\Omega/2) = i\\Omega_R/2 \\implies A = i\\Omega_R/\\Omega$:",
          tex: "c_a(t) = i\\frac{\\Omega_R}{\\Omega} e^{i\\Delta t/2} \\sin\\!\\left(\\frac{\\Omega t}{2}\\right) \\implies P_a(t) = |c_a(t)|^2 = \\frac{\\Omega_R^2}{\\Omega^2}\\sin^2\\!\\left(\\frac{\\Omega t}{2}\\right)",
          citation: { book: "SZ", chapter: 5, section: "5.2.1", equation: "(5.2.21)–(5.2.23)", page: "153" },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: "fc-ch05-1",
      front: "How does detuning $\\Delta = \\omega - \\nu$ affect the frequency and amplitude of semiclassical Rabi oscillations?",
      back: "Frequency INCREASES to $\\Omega = \\sqrt{\\Omega_R^2 + \\Delta^2}$, while maximum excited-state probability DECREASES to $P_{a,\\max} = \\Omega_R^2 / (\\Omega_R^2 + \\Delta^2) < 1$.",
      citation: { book: "SZ", chapter: 5, section: "5.2", equation: "(5.2.16), (5.2.21)", page: "153" },
    },
    {
      id: "fc-ch05-2",
      front: "What physical terms are dropped in the Rotating-Wave Approximation (RWA), and when is it valid?",
      back: "Counter-rotating terms oscillating at $\\omega + \\nu$ (energy-nonconserving simultaneous excitation + photon emission). Valid when $|\\Delta| \\ll \\omega + \\nu$ and $\\Omega_R \\ll \\omega$.",
      citation: { book: "SZ", chapter: 5, section: "5.2.1", page: "152" },
    },
  ],
  quiz: [
    {
      id: "q-ch05-1",
      prompt: "A two-level atom starts in $|b\\rangle$ and is driven at detuning $\\Delta = \\sqrt{3}\\,\\Omega_R$. What is the maximum probability $P_{a,\\max}$ of finding it in $|a\\rangle$?",
      options: ["$100\\%$", "$75\\%$", "$50\\%$", "$25\\%$"],
      correctIndex: 3,
      explanation:
        "$\\Omega = \\sqrt{\\Omega_R^2 + 3\\Omega_R^2} = 2\\Omega_R$, so $P_{a,\\max} = (\\Omega_R / \\Omega)^2 = (1/2)^2 = 1/4 = 25\\%$.",
      citation: { book: "SZ", chapter: 5, section: "5.2", equation: "(5.2.16), (5.2.21)", page: "153" },
    },
  ],
  problems: [
    {
      id: "prob-ch05-1",
      title: "Designing a Resonant π/2-Pulse and π-Pulse",
      difficulty: "Core",
      statement:
        "Starting from $|b\\rangle$ on resonance ($\\Delta = 0$, $\\phi = 0$), use S&Z Eqs. (5.2.21)–(5.2.22) to find the exact atomic state $|\\psi(t)\\rangle$ after (a) a $\\pi/2$-pulse ($\\Omega_R t = \\pi/2$) and (b) a $\\pi$-pulse ($\\Omega_R t = \\pi$).",
      hints: [
        "Set $\\Delta = 0, \\Omega = \\Omega_R, c_a(0) = 0, c_b(0) = 1$ in Eqs. (5.2.21)–(5.2.22).",
        "Recall $c_a(t) = i\\sin(\\Omega_R t/2)$ and $c_b(t) = \\cos(\\Omega_R t/2)$.",
      ],
      solutionSteps: [
        "At $\\Omega_R t = \\pi/2$: $c_a = i\\sin(\\pi/4) = i/\\sqrt{2}$ and $c_b = \\cos(\\pi/4) = 1/\\sqrt{2}$, creating the equal superposition $|\\psi\\rangle = \\frac{1}{\\sqrt{2}}(|b\\rangle + i|a\\rangle)$.",
        "At $\\Omega_R t = \\pi$: $c_a = i\\sin(\\pi/2) = i$ and $c_b = \\cos(\\pi/2) = 0$, inverting the atom completely into $i|a\\rangle$ ($P_a = 1$).",
      ],
      finalAnswerTex: "|\\psi(\\pi/2)\\rangle = \\frac{1}{\\sqrt{2}}(|b\\rangle + i|a\\rangle), \\qquad |\\psi(\\pi)\\rangle = i|a\\rangle",
      citation: { book: "SZ", chapter: 5, section: "5.2.1", equation: "(5.2.21)–(5.2.22)", page: "153" },
    },
  ],
};

import type { ChapterData } from "@/types/study";
import { MIDTERM_CHAPTERS } from "../syllabus";

export const chapter10: ChapterData = {
  meta: MIDTERM_CHAPTERS[7],
  overview:
    "Chapter 10 studies **resonance fluorescence**: light scattered by a single two-level atom driven continuously by a resonant laser while undergoing spontaneous emission ($\\Gamma$). In the strong-field limit ($\\Omega_R \\gg \\Gamma$), the **dressed-state picture** transparently explains the three-peaked **Mollow triplet** (positions $\\omega_L, \\omega_L \\pm \\Omega_R$, widths $\\Gamma$ & $3\\Gamma/2$, peak ratio 1:3:1) and **photon antibunching** ($g^{(2)}(0) = 0$).",
  notationNotes: [
    {
      symbol: "|\\pm\\rangle",
      meaning:
        "Semiclassical dressed eigenstates of $\\mathscr{V} = \\frac{\\hbar\\Omega_R}{2}(|a\\rangle\\langle b| + |b\\rangle\\langle a|)$: $|\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|a\\rangle \\pm |b\\rangle)$ with eigenvalues $\\pm\\frac{\\hbar\\Omega_R}{2}$.",
      citation: { book: "SZ", chapter: 10, section: "10.2.3", equation: "(10.2.12)–(10.2.13)", page: "297" },
    },
    {
      symbol: "S(\\omega)",
      meaning:
        "Stationary fluorescence power spectrum, proportional to the Fourier transform of $\\langle\\sigma_+(t+\\tau)\\sigma_-(t)\\rangle_{\\text{ss}}$ via the Onsager-Lax quantum regression theorem.",
      citation: { book: "SZ", chapter: 10, section: "10.4–10.5", page: "300–305" },
    },
  ],
  summarySections: [
    {
      id: "ch10-sec1",
      title: "10.2–10.5 Weak vs. Strong Driving, Dressed States & the Mollow Triplet",
      body:
        "The fluorescence spectrum of a driven two-level atom changes dramatically with driving strength $\\Omega_R / \\Gamma$. In the **weak-field limit** ($\\Omega_R \\ll \\Gamma$), the atom scatters elastically like a driven classical oscillator, producing a razor-sharp Rayleigh delta peak $\\delta(\\omega - \\omega_L)$ (limited only by the laser linewidth, narrower than $\\Gamma$!).",
      deepDive: [
        "In the **strong-field limit** ($\\Omega_R \\gg \\Gamma$), the laser dresses the bare atom into manifolds of doublets $|\\pm, N\\rangle = \\frac{1}{\\sqrt{2}}(|a, N\\rangle \\pm |b, N+1\\rangle)$ split by $\\hbar\\Omega_R$ (and separated from adjacent manifolds by $\\hbar\\omega_L$). Spontaneous emission triggers four transitions from manifold $N$ down to $N - 1$: $|+, N\\rangle \\to |+, N-1\\rangle$ and $|-, N\\rangle \\to |-, N-1\\rangle$ both emit at the central laser frequency $\\omega_L$; $|+, N\\rangle \\to |-, N-1\\rangle$ emits at the upper sideband $\\omega_L + \\Omega_R$; and $|-, N\\rangle \\to |+, N-1\\rangle$ emits at the lower sideband $\\omega_L - \\Omega_R$!",
        "Solving the master equation in the dressed-state basis (S&Z Eqs. 10.2.17–10.2.18, p. 297) yields the exact decay rates immediately: dressed populations $\\rho_{++}$ decay at $\\Gamma/2$ (central peak HWHM $= \\Gamma/2$, FWHM $= \\Gamma$, integrated weight $1/2$), while dressed coherences $\\rho_{+-}$ decay at $3\\Gamma/4$ (sideband HWHM $= 3\\Gamma/4$, FWHM $= 3\\Gamma/2$, integrated weight $1/4$ each). Because peak height $=$ weight $/ (\\pi \\cdot \\text{HWHM})$, the height ratio is $\\frac{1/2}{\\Gamma/2} : \\frac{1/4}{3\\Gamma/4} = 3 : 1$ — the famous **1 : 3 : 1 Mollow triplet**!",
      ],
      keyTakeaways: [
        "Weak field ($\\Omega_R \\ll \\Gamma$): purely elastic Rayleigh peak $\\delta(\\omega - \\omega_L)$ (narrower than the natural linewidth $\\Gamma$!).",
        "Strong field ($\\Omega_R \\gg \\Gamma$): inelastic **Mollow triplet** at $\\omega_L$ (FWHM $= \\Gamma$, weight $1/2$) and $\\omega_L \\pm \\Omega_R$ (FWHM $= 3\\Gamma/2$, weight $1/4$ each) $\\implies$ peak height ratio **1 : 3 : 1**.",
        "Photon antibunching (Sec. 10.6): after emitting a photon, the single atom is projected into its ground state $|b\\rangle$ and CANNOT emit a second photon until the laser re-excites it—guaranteeing $g^{(2)}(0) = 0$!",
      ],
      citation: { book: "SZ", chapter: 10, section: "10.2, 10.5–10.6", page: "293–307" },
      equations: [
        {
          id: "eq-10-2-dressed",
          title: "Dressed-State Master Equations & Secular Decay Rates",
          tex: "\\dot{\\rho}_{++} = -\\frac{\\Gamma}{2}\\rho_{++} + \\frac{\\Gamma}{4}, \\qquad \\dot{\\rho}_{+-} \\cong -\\left(i\\Omega_R + \\frac{3\\Gamma}{4}\\right)\\rho_{+-} \\quad (\\Omega_R \\gg \\Gamma)",
          explanation:
            "In steady state $\\rho_{++}(\\infty) = \\rho_{--}(\\infty) = 1/2$ and $\\rho_{+-}(\\infty) = 0$. By the quantum regression theorem, the decay rates $\\Gamma/2$ and $3\\Gamma/4$ directly become the HWHMs of the central peak and sidebands!",
          citation: { book: "SZ", chapter: 10, section: "10.2.3", equation: "(10.2.17)–(10.2.18)", page: "297" },
        },
        {
          id: "eq-10-5-mollow",
          title: "Strong-Field Mollow Triplet Inelastic Spectrum",
          tex: "S_{\\text{inel}}(\\omega) \\propto \\frac{1}{2}\\frac{\\Gamma/2}{(\\omega - \\omega_L)^2 + (\\Gamma/2)^2} + \\frac{1}{4}\\frac{3\\Gamma/4}{(\\omega - \\omega_L - \\Omega_R)^2 + (3\\Gamma/4)^2} + \\frac{1}{4}\\frac{3\\Gamma/4}{(\\omega - \\omega_L + \\Omega_R)^2 + (3\\Gamma/4)^2}",
          explanation:
            "At $\\omega = \\omega_L$, the central peak height is $\\frac{1/2}{\\Gamma/2} = \\frac{1}{\\Gamma}$; at $\\omega = \\omega_L \\pm \\Omega_R$, each sideband height is $\\frac{1/4}{3\\Gamma/4} = \\frac{1}{3\\Gamma}$ — giving the exact $1 : 3 : 1$ height ratio.",
          citation: { book: "SZ", chapter: 10, section: "10.5.2", page: "305" },
        },
      ],
    },
  ],
  derivations: [
    {
      id: "deriv-ch10-mollow-widths",
      title: "Deriving the Mollow Triplet Widths (Γ/2 and 3Γ/4) in the Dressed Basis",
      subtitle:
        "Transform the master equation $\\dot{\\rho} = -\\frac{i}{\\hbar}[\\mathscr{V}, \\rho] + \\mathscr{L}\\rho$ into the dressed basis $|\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|a\\rangle \\pm |b\\rangle)$ explicitly.",
      citation: { book: "SZ", chapter: 10, section: "10.2.3, App. 10.B", equation: "(10.2.12)–(10.2.18)", page: "297, 316–317" },
      steps: [
        {
          title: "Express bare operators σ_+ and σ_- in the dressed basis |±⟩",
          explanation:
            "Invert $|\\pm\\rangle = \\frac{1}{\\sqrt{2}}(|a\\rangle \\pm |b\\rangle)$ to get $|a\\rangle = \\frac{1}{\\sqrt{2}}(|+\\rangle + |-\\rangle)$ and $|b\\rangle = \\frac{1}{\\sqrt{2}}(|+\\rangle - |-\\rangle)$. Then $\\sigma_- = |b\\rangle\\langle a|$ becomes:",
          tex: "\\sigma_- = \\frac{1}{2}(|+\\rangle - |-\\rangle)(\\langle +| + \\langle -|) = \\frac{1}{2}\\left(|+\\rangle\\langle +| - |-\\rangle\\langle -| + |+\\rangle\\langle -| - |-\\rangle\\langle +|\\right)",
          mathNote:
            "Notice the four transitions directly visible in $\\sigma_-$: $|+\\rangle\\langle +|$ & $|-\\rangle\\langle -|$ (zero frequency shift $\\to \\omega_L$), $|+\\rangle\\langle -|$ (frequency $-\\Omega_R$), and $|-\\rangle\\langle +|$ (frequency $+\\Omega_R$)! That's why $\\langle\\sigma_-(t)\\rangle e^{i\\omega t} = \\frac{1}{2}[\\rho_{++} - \\rho_{--} - \\rho_{+-} + \\rho_{-+}]$ (Eq. 10.2.16).",
          citation: { book: "SZ", chapter: 10, section: "10.2.3", equation: "(10.2.16)", page: "297" },
        },
        {
          title: "Evaluate the dressed population rate equation ρ̇_++",
          explanation:
            "Insert $|\\pm\\rangle$ into $\\dot{\\rho} = -\\frac{i}{\\hbar}[\\mathscr{V}, \\rho] - \\frac{\\Gamma}{2}(\\sigma_+\\sigma_-\\rho - 2\\sigma_-\\rho\\sigma_+ + \\rho\\sigma_+\\sigma_-)$. Because $\\mathscr{V}|\\pm\\rangle = \\pm\\frac{\\hbar\\Omega_R}{2}|\\pm\\rangle$, the commutator vanishes for diagonal $\\rho_{++}$:",
          tex: "\\dot{\\rho}_{++} = -\\frac{\\Gamma}{2}\\rho_{++} + \\frac{\\Gamma}{4}(\\rho_{++} + \\rho_{--}) = -\\frac{\\Gamma}{2}\\rho_{++} + \\frac{\\Gamma}{4}",
          mathNote:
            "Using $\\rho_{++} + \\rho_{--} = 1$, the decay rate of $\\rho_{++} - \\rho_{--}$ is $\\Gamma/2$ — directly giving the central Mollow peak HWHM $= \\Gamma/2$ (FWHM $= \\Gamma$)!",
          citation: { book: "SZ", chapter: 10, section: "10.2.3", equation: "(10.2.17a)", page: "297" },
        },
        {
          title: "Evaluate the dressed coherence rate equation ρ̇_+- & secular limit",
          explanation:
            "For off-diagonal $\\rho_{+-}$, the commutator gives $-i\\Omega_R \\rho_{+-}$, while the Lindblad dissipator gives $-\\frac{3\\Gamma}{4}\\rho_{+-} - \\frac{\\Gamma}{4}\\rho_{-+} - \\frac{\\Gamma}{2}$:",
          tex: "\\dot{\\rho}_{+-} = -\\left(i\\Omega_R + \\frac{3\\Gamma}{4}\\right)\\rho_{+-} - \\frac{\\Gamma}{4}\\rho_{-+} - \\frac{\\Gamma}{2} \\xrightarrow{\\Omega_R \\gg \\Gamma} -\\left(i\\Omega_R + \\frac{3\\Gamma}{4}\\right)\\rho_{+-}",
          mathNote:
            "In the strong-field secular limit ($\\Omega_R \\gg \\Gamma$), $\\rho_{+-} \\sim e^{-i\\Omega_R t}$ and $\\rho_{-+} \\sim e^{+i\\Omega_R t}$ oscillate at opposite signs and decouple, leaving the exact sideband frequency $\\pm\\Omega_R$ and HWHM $= 3\\Gamma/4$ (FWHM $= 3\\Gamma/2$)!",
          citation: { book: "SZ", chapter: 10, section: "10.2.3", equation: "(10.2.17b)–(10.2.18)", page: "297" },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: "fc-ch10-1",
      front: "What are the positions, FWHMs, integrated weights, and peak height ratio of the strong-field Mollow triplet?",
      back: "Central peak at $\\omega_L$: FWHM $= \\Gamma$, weight $1/2$. Sidebands at $\\omega_L \\pm \\Omega_R$: FWHM $= 3\\Gamma/2$, weight $1/4$ each. Peak height ratio: **1 : 3 : 1**.",
      citation: { book: "SZ", chapter: 10, section: "10.2, 10.5", page: "297, 305" },
    },
    {
      id: "fc-ch10-2",
      front: "Why does single-atom resonance fluorescence exhibit perfect photon antibunching $g^{(2)}(0) = 0$?",
      back: "Detecting a first fluorescent photon collapses the single atom into its ground state $|b\\rangle$. It cannot emit a second photon until the driving laser coherently re-excites it to $|a\\rangle$, so two simultaneous photons are impossible.",
      citation: { book: "SZ", chapter: 10, section: "10.6", page: "305–307" },
    },
  ],
  quiz: [
    {
      id: "q-ch10-1",
      prompt: "In the strong-field Mollow triplet ($\\Omega_R \\gg \\Gamma$), what is the ratio of the central peak height to each sideband peak height?",
      options: ["$1 : 1$", "$2 : 1$", "$3 : 1$", "$4 : 1$"],
      correctIndex: 2,
      explanation:
        "Central peak has weight $1/2$ and HWHM $\\Gamma/2$ (height $\\propto 1/\\Gamma$); each sideband has weight $1/4$ and HWHM $3\\Gamma/4$ (height $\\propto 1/(3\\Gamma)$), giving a $3 : 1$ ratio (1 : 3 : 1 overall).",
      citation: { book: "SZ", chapter: 10, section: "10.2.3, 10.5.2", page: "297, 305" },
    },
  ],
  problems: [
    {
      id: "prob-ch10-1",
      title: "Verifying the 1 : 3 : 1 Peak Height Ratio from Dressed-State Weights & Widths",
      difficulty: "Core",
      statement:
        "Given a normalized Lorentzian $L(\\delta, \\gamma) = \\frac{1}{\\pi}\\frac{\\gamma}{\\delta^2 + \\gamma^2}$ (area $= 1$, peak height $= \\frac{1}{\\pi\\gamma}$), compute the exact ratio of the central peak height to a sideband peak height in the strong-field Mollow triplet using the dressed-state weights ($w_0 = 1/2$, $w_{\\pm} = 1/4$) and HWHMs ($\\gamma_0 = \\Gamma/2$, $\\gamma_{\\pm} = 3\\Gamma/4$).",
      hints: [
        "Evaluate $w_0 L(0, \\gamma_0)$ and $w_{\\pm} L(0, \\gamma_{\\pm})$.",
        "Take their ratio and simplify the fractions.",
      ],
      solutionSteps: [
        "Central peak height at $\\omega = \\omega_L$: $H_0 = \\frac{1}{2} \\cdot \\frac{1}{\\pi (\\Gamma/2)} = \\frac{1}{\\pi\\Gamma}$.",
        "Each sideband peak height at $\\omega = \\omega_L \\pm \\Omega_R$: $H_{\\pm} = \\frac{1}{4} \\cdot \\frac{1}{\\pi (3\\Gamma/4)} = \\frac{1}{3\\pi\\Gamma}$.",
        "Taking the ratio gives $H_- : H_0 : H_+ = \\frac{1}{3} : 1 : \\frac{1}{3} = 1 : 3 : 1$!",
      ],
      finalAnswerTex: "H_- : H_0 : H_+ = \\frac{1}{3\\pi\\Gamma} : \\frac{1}{\\pi\\Gamma} : \\frac{1}{3\\pi\\Gamma} = 1 : 3 : 1",
      citation: { book: "SZ", chapter: 10, section: "10.2.3, 10.5.2", page: "297, 305" },
    },
  ],
};

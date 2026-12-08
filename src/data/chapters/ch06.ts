import type { ChapterData } from "@/types/study";
import { MIDTERM_CHAPTERS } from "../syllabus";

export const chapter06: ChapterData = {
  meta: MIDTERM_CHAPTERS[5],
  overview:
    "Chapter 6 quantizes the electromagnetic field interacting with a two-level atom. For a single cavity mode, this gives the **Jaynes-Cummings model**—exhibiting vacuum Rabi oscillations, dressed states, and quantum **collapse and revival** in a coherent field. Coupling instead to the 3D free-space continuum yields **Weisskopf-Wigner spontaneous emission**.",
  notationNotes: [
    {
      symbol: "g",
      meaning:
        "Single-photon vacuum Rabi coupling constant $g = \\wp_{ab}\\mathscr{E}_\\nu / \\hbar$ (S&Z Ch. 6.1, Eq. 6.1.8).",
      citation: { book: "SZ", chapter: 6, section: "6.1–6.2", page: "194–197" },
    },
    {
      symbol: "\\Omega_n",
      meaning:
        "Generalized $n$-photon Rabi frequency $\\Omega_n = \\sqrt{\\Delta^2 + 4g^2(n+1)}$; on resonance $\\Omega_n = 2g\\sqrt{n+1}$ (nonzero even at $n = 0$: vacuum Rabi frequency $2g$!).",
      citation: { book: "SZ", chapter: 6, section: "6.2", equation: "(6.2.18)", page: "199" },
    },
    {
      symbol: "\\Gamma",
      meaning:
        "Weisskopf-Wigner free-space spontaneous emission rate $\\Gamma = \\frac{1}{4\\pi\\epsilon_0}\\frac{4\\omega^3 \\wp_{ab}^2}{3\\hbar c^3}$ (Einstein $A$ coefficient).",
      citation: { book: "SZ", chapter: 6, section: "6.3", equation: "(6.3.14)", page: "209" },
    },
  ],
  summarySections: [
    {
      id: "ch06-sec1",
      title: "6.1–6.2 The Jaynes-Cummings Model, Dressed States & Collapse-Revival",
      body:
        "Replacing the classical field in Chapter 5 with a single quantized cavity mode ($a, a^\\dagger$) and applying the RWA yields the **Jaynes-Cummings Hamiltonian** $\\mathscr{H}_{\\text{JC}} = \\frac{1}{2}\\hbar\\omega\\sigma_z + \\hbar\\nu a^\\dagger a + \\hbar g(\\sigma_+ a + a^\\dagger \\sigma_-)$. Because $\\mathscr{H}_{\\text{JC}}$ conserves the total excitation number $N = a^\\dagger a + |a\\rangle\\langle a|$, the infinite Hilbert space block-diagonalizes into independent $2 \\times 2$ doublets $\\{|a, n\\rangle, |b, n+1\\rangle\\}$!",
      deepDive: [
        "Even when the cavity starts completely EMPTY ($|a, 0\\rangle$), the excited atom oscillates coherently with $|b, 1\\rangle$ at the **vacuum Rabi frequency** $2g$—spontaneous emission inside a high-Q cavity is REVERSIBLE! Diagonalizing each $2 \\times 2$ block yields the **Jaynes-Cummings dressed states** $|+, n\\rangle, |-, n\\rangle$ split by $\\hbar\\Omega_n = \\hbar\\sqrt{\\Delta^2 + 4g^2(n+1)}$ (producing the famous $\\sqrt{n+1}$ anharmonic ladder observed in cavity & circuit QED).",
        "When the cavity starts in a **coherent state** $|\\alpha\\rangle$ with $\\bar{n} = |\\alpha|^2 \\gg 1$, the atomic inversion sums over all $n$-photon Rabi oscillations: $W(t) = \\sum_n P(n)\\cos(2g\\sqrt{n+1}\\,t)$. Because $\\sqrt{n+1}$ varies across the Poisson width $\\Delta n = \\sqrt{\\bar{n}}$, the oscillations rapidly dephase (**collapse** at $t_c \\approx 1/g$, independent of $\\bar{n}$!). Then, because $n$ is **discrete** (integer photons!), neighboring frequencies rephase modulo $2\\pi$ at $t_R \\approx 2\\pi\\sqrt{\\bar{n}}/g$, causing dramatic **quantum revivals**—direct experimental proof of field quantization!",
      ],
      keyTakeaways: [
        "Block-diagonal conservation: $|a, n\\rangle$ couples ONLY to $|b, n+1\\rangle$ (never to $|b, n-1\\rangle$ under RWA).",
        "Vacuum Rabi splitting: at $n = 0$, the dressed states $|\\pm, 0\\rangle = \\frac{1}{\\sqrt{2}}(|a, 0\\rangle \\pm |b, 1\\rangle)$ are split by $2\\hbar g$.",
        "Collapse time $t_c \\sim 1/g$ (independent of $\\bar{n}$!) vs. Revival time $t_R \\approx 2\\pi\\sqrt{\\bar{n}}/g$ (scales as $\\sqrt{\\bar{n}}$!).",
      ],
      citation: { book: "SZ", chapter: 6, section: "6.1–6.2", page: "194–205" },
      alsoIn: [
        { book: "GK", chapter: 4, section: "4.5–4.6", page: "90–102" },
        { book: "Meystre", chapter: 3, section: "3.1–3.3", page: "75–83" },
      ],
      equations: [
        {
          id: "eq-6-jc-ham",
          title: "Jaynes-Cummings Hamiltonian & Atomic Inversion W(t)",
          tex: "\\mathscr{H}_{\\text{JC}} = \\frac{1}{2}\\hbar\\omega\\sigma_z + \\hbar\\nu a^\\dagger a + \\hbar g\\left(\\sigma_+ a + a^\\dagger \\sigma_-\\right), \\qquad W(t) = \\sum_{n=0}^{\\infty} P(n) \\frac{\\Delta^2 + 4g^2(n+1)\\cos(\\Omega_n t)}{\\Omega_n^2}",
          explanation:
            "For an atom initially in $|a\\rangle$ and field with photon distribution $P(n) = \\rho_{nn}(0)$, $W(t) = \\sum_n (|c_{a,n}|^2 - |c_{b,n}|^2)$ (Eq. 6.2.20). On resonance ($\\Delta = 0$), $W(t) = \\sum_n P(n)\\cos(2g\\sqrt{n+1}\\,t)$.",
          symbolBreakdown: [
            "$\\sigma_+ = |a\\rangle\\langle b|$ (atomic raising), $\\sigma_- = |b\\rangle\\langle a|$ (atomic lowering), $\\sigma_z = |a\\rangle\\langle a| - |b\\rangle\\langle b|$.",
            "On-resonance dressed states: $|\\pm, n\\rangle = \\frac{1}{\\sqrt{2}}(|a, n\\rangle \\pm |b, n+1\\rangle)$ with energy splitting $\\hbar\\Omega_n = 2\\hbar g\\sqrt{n+1}$.",
          ],
          citation: { book: "SZ", chapter: 6, section: "6.2", equation: "(6.2.18)–(6.2.20)", page: "199" },
          alsoIn: [{ book: "Meystre", chapter: 3, section: "3.2–3.3", page: "80–83" }],
        },
      ],
    },
    {
      id: "ch06-sec2",
      title: "6.3 Weisskopf-Wigner Theory of Spontaneous Emission",
      body:
        "Why does an excited atom in **free space** decay irreversibly instead of undergoing vacuum Rabi oscillations? Because in free space the atom couples to an **infinite continuum** of vacuum modes $\\mathbf{k}, \\lambda$ with density of states $D(\\nu) = V\\nu^2/(\\pi^2 c^3)$! Once the photon is emitted into this continuum, the revival time goes to infinity and the excited-state amplitude decays exponentially as $c_a(t) = e^{-(\\Gamma/2)t}$.",
      deepDive: [
        "Starting from $|\\psi(0)\\rangle = |a, 0\\rangle$, the exact Schrödinger equation gives an integro-differential equation for $c_a(t)$ containing a memory kernel $\\sum_{\\mathbf{k}} |g_{\\mathbf{k}}|^2 e^{i(\\omega - \\nu_k)(t - t')}$. In the **Weisskopf-Wigner (Markov) approximation**, because the mode continuum is smooth around $\\nu_k = \\omega$, the kernel peaks sharply at $t' = t$, letting us pull $c_a(t') \\approx c_a(t)$ outside the integral and use $\\int_0^\\infty d\\tau\\,e^{i(\\omega-\\nu_k)\\tau} = \\pi\\delta(\\omega - \\nu_k) + i\\mathcal{P}\\frac{1}{\\omega - \\nu_k}$.",
        "The real part ($\\pi\\delta$) yields irreversible exponential decay $P_a(t) = |c_a(t)|^2 = e^{-\\Gamma t}$ with the exact Einstein $A$-coefficient $\\Gamma = \\frac{\\omega^3 \\wp_{ab}^2}{3\\pi\\epsilon_0 \\hbar c^3}$, while the imaginary principal-value part gives a tiny radiative level shift (Lamb shift). The emitted photon has a **Lorentzian spectrum** of FWHM $\\Gamma$ (natural linewidth).",
      ],
      keyTakeaways: [
        "Spontaneous emission is irreversible ONLY because free space has a continuum of vacuum modes ($t_R \\to \\infty$). Inside a tiny resonant cavity, emission becomes reversible (vacuum Rabi oscillations) or enhanced/inhibited (Purcell effect).",
        "Amplitude decays as $e^{-\\Gamma t/2}$, so population $P_a(t) = |c_a(t)|^2 = e^{-\\Gamma t}$ and the emission spectrum is Lorentzian with FWHM $= \\Gamma$ (HWHM $= \\Gamma/2$).",
      ],
      citation: { book: "SZ", chapter: 6, section: "6.3", page: "206–210" },
      alsoIn: [{ book: "Meystre", chapter: 5, section: "5.1.2", page: "126–129" }],
      equations: [
        {
          id: "eq-6-3-ww",
          title: "Weisskopf-Wigner Decay Rate Γ & Natural Lorentzian Spectrum",
          tex: "P_a(t) = e^{-\\Gamma t}, \\qquad \\Gamma = \\frac{1}{4\\pi\\epsilon_0}\\frac{4\\omega^3 \\wp_{ab}^2}{3\\hbar c^3}, \\qquad |c_{b,\\mathbf{k}}(\\infty)|^2 = \\frac{|g_{\\mathbf{k}}|^2}{(\\nu_k - \\omega)^2 + (\\Gamma/2)^2}",
          explanation:
            "Notice $\\Gamma \\propto \\omega^3$ (blue/UV transitions decay much faster than microwave transitions, where mode density $D(\\nu) \\propto \\nu^2$ is tiny).",
          citation: { book: "SZ", chapter: 6, section: "6.3", equation: "(6.3.14)–(6.3.16)", page: "209" },
        },
      ],
    },
  ],
  derivations: [
    {
      id: "deriv-ch06-jc-revival",
      title: "Jaynes-Cummings Collapse Time t_c and Revival Time t_R (Explicit Math)",
      subtitle:
        "From the exact $2\\times 2$ block diagonalization to $t_c \\approx 1/g$ and $t_R \\approx 2\\pi\\sqrt{\\bar{n}}/g$.",
      citation: { book: "SZ", chapter: 6, section: "6.2", page: "197–201" },
      alsoIn: [
        { book: "GK", chapter: 4, section: "4.5", page: "95–98" },
        { book: "Meystre", chapter: 3, section: "3.3", page: "81–83" },
      ],
      steps: [
        {
          title: "Diagonalize the resonant 2 × 2 Jaynes-Cummings block {|a, n⟩, |b, n+1⟩}",
          explanation:
            "On resonance ($\\omega = \\nu$), the interaction Hamiltonian $\\mathscr{V} = \\hbar g(\\sigma_+ a + a^\\dagger \\sigma_-)$ couples ONLY $|a, n\\rangle$ and $|b, n+1\\rangle$ with matrix element $\\langle a, n|\\mathscr{V}|b, n+1\\rangle = \\hbar g\\sqrt{n+1}$:",
          tex: "\\mathscr{V}_n = \\hbar g\\sqrt{n+1}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} \\implies E_{\\pm, n} = \\pm\\hbar g\\sqrt{n+1}, \\qquad |\\pm, n\\rangle = \\frac{1}{\\sqrt{2}}\\left(|a, n\\rangle \\pm |b, n+1\\rangle\\right)",
          mathNote:
            "Writing $|a, n\\rangle = \\frac{1}{\\sqrt{2}}(|+,n\\rangle + |-,n\\rangle)$ and evolving each eigenstate by $e^{\\mp i g\\sqrt{n+1}\\,t}$ gives $|\\psi_n(t)\\rangle = \\cos(g\\sqrt{n+1}\\,t)|a, n\\rangle - i\\sin(g\\sqrt{n+1}\\,t)|b, n+1\\rangle$.",
          citation: { book: "SZ", chapter: 6, section: "6.2.1", page: "197–199" },
        },
        {
          title: "Sum over the coherent-state Poisson distribution to get W(t)",
          explanation:
            "For an atom initially in $|a\\rangle$ and a coherent field $P(n) = e^{-\\bar{n}}\\bar{n}^n/n!$, the inversion in block $n$ is $\\cos^2(g\\sqrt{n+1}\\,t) - \\sin^2(g\\sqrt{n+1}\\,t) = \\cos(2g\\sqrt{n+1}\\,t)$:",
          tex: "W(t) = \\sum_{n=0}^{\\infty} e^{-\\bar{n}}\\frac{\\bar{n}^n}{n!} \\cos\\!\\left(2g\\sqrt{n+1}\\,t\\right)",
          citation: { book: "SZ", chapter: 6, section: "6.2.1", equation: "(6.2.20)", page: "199" },
        },
        {
          title: "Derive the collapse time t_c from dephasing across the Poisson width Δn = √n̄",
          explanation:
            "Collapse occurs when the phases of the upper and lower edges of the Poisson distribution ($n = \\bar{n} \\pm \\sqrt{\\bar{n}}$) drift apart by $\\sim 2\\pi$ (or $\\sim 1\\text{ rad}$):",
          tex: "2g\\left(\\sqrt{\\bar{n} + \\sqrt{\\bar{n}}} - \\sqrt{\\bar{n} - \\sqrt{\\bar{n}}}\\right) t_c \\approx 2 \\implies 2g\\sqrt{\\bar{n}}\\left[\\left(1 + \\frac{1}{2\\sqrt{\\bar{n}}}\\right) - \\left(1 - \\frac{1}{2\\sqrt{\\bar{n}}}\\right)\\right] t_c = 2g t_c \\approx 2 \\implies t_c \\approx \\frac{1}{g}",
          mathNote:
            "Using $\\sqrt{1 \\pm \\epsilon} \\approx 1 \\pm \\frac{\\epsilon}{2}$ with $\\epsilon = 1/\\sqrt{\\bar{n}}$, the $\\sqrt{\\bar{n}}$ factors CANCEL—proving collapse time $t_c \\sim 1/g$ is independent of $\\bar{n}$!",
          citation: { book: "GK", chapter: 4, section: "4.5", equation: "(4.102)", page: "97" },
        },
        {
          title: "Derive the revival time t_R from discrete neighbor rephasing",
          explanation:
            "Revival occurs when adjacent integer photon terms ($n = \\bar{n}$ and $n = \\bar{n} + 1$) accumulate an exact $2\\pi$ phase difference so all neighboring terms come back in phase:",
          tex: "2g\\left(\\sqrt{\\bar{n} + 1} - \\sqrt{\\bar{n}}\\right) t_R = 2\\pi \\xrightarrow{\\bar{n} \\gg 1} 2g\\left(\\frac{1}{2\\sqrt{\\bar{n}}}\\right) t_R = 2\\pi \\implies t_R \\approx \\frac{2\\pi\\sqrt{\\bar{n}}}{g}",
          mathNote:
            "We used $\\sqrt{\\bar{n}+1} - \\sqrt{\\bar{n}} = \\frac{1}{\\sqrt{\\bar{n}+1} + \\sqrt{\\bar{n}}} \\approx \\frac{1}{2\\sqrt{\\bar{n}}}$. Because $t_R$ depends on $\\Delta n = 1$ integer spacing, revivals are a purely quantum signature of discrete photons!",
          citation: { book: "GK", chapter: 4, section: "4.5", equation: "(4.104)", page: "98" },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: "fc-ch06-1",
      front: "What are the resonant Jaynes-Cummings collapse time $t_c$ and first revival time $t_R$ for a coherent field with $\\bar{n} \\gg 1$?",
      back: "Collapse time $t_c \\approx 1/g$ (independent of $\\bar{n}$!); Revival time $t_R \\approx 2\\pi\\sqrt{\\bar{n}}/g$ (scales as $\\sqrt{\\bar{n}}$).",
      citation: { book: "GK", chapter: 4, section: "4.5", equation: "(4.102)–(4.104)", page: "97–98" },
    },
    {
      id: "fc-ch06-2",
      front: "Why does an excited atom in an empty cavity ($n = 0$) undergo vacuum Rabi oscillations instead of exponential decay?",
      back: "In a single-mode lossless cavity, $|a, 0\\rangle$ couples only to $|b, 1\\rangle$ with coupling $g$, producing coherent oscillation at $2g$. Exponential Weisskopf-Wigner decay requires coupling to an infinite continuum of free-space modes.",
      citation: { book: "SZ", chapter: 6, section: "6.2–6.3", page: "199, 206" },
    },
  ],
  quiz: [
    {
      id: "q-ch06-1",
      prompt: "In the resonant Jaynes-Cummings model with a coherent field, if you quadruple the mean photon number ($\\bar{n} \\to 4\\bar{n}$), how do the collapse time $t_c$ and revival time $t_R$ change?",
      options: [
        "Both $t_c$ and $t_R$ double.",
        "$t_c$ stays unchanged ($\\sim 1/g$), while $t_R$ doubles.",
        "$t_c$ halves, while $t_R$ quadruples.",
        "Both $t_c$ and $t_R$ stay unchanged.",
      ],
      correctIndex: 1,
      explanation:
        "$t_c \\sim 1/g$ is independent of $\\bar{n}$, while $t_R \\approx 2\\pi\\sqrt{\\bar{n}}/g$ doubles when $\\bar{n} \\to 4\\bar{n}$.",
      citation: { book: "Meystre", chapter: 3, section: "3.3", page: "82–83" },
    },
  ],
  problems: [
    {
      id: "prob-ch06-1",
      title: "Jaynes-Cummings Dressed States with Nonzero Detuning Δ",
      difficulty: "Midterm",
      statement:
        "Diagonalize the $2 \\times 2$ Jaynes-Cummings Hamiltonian in the basis $\\{|a, n\\rangle, |b, n+1\\rangle\\}$ with nonzero detuning $\\Delta = \\omega - \\nu$ to find the exact dressed-state eigenenergies $E_{\\pm, n}$ and mixing angle $\\theta_n$.",
      hints: [
        "Write the $2\\times 2$ matrix as $\\hbar(n + \\frac{1}{2})\\nu I + \\frac{\\hbar}{2}\\begin{pmatrix} \\Delta & 2g\\sqrt{n+1} \\\\ 2g\\sqrt{n+1} & -\\Delta \\end{pmatrix}$.",
        "Find the eigenvalues of the traceless Hermitian $2\\times 2$ part: $\\pm\\frac{\\hbar}{2}\\sqrt{\\Delta^2 + 4g^2(n+1)} = \\pm\\frac{\\hbar\\Omega_n}{2}$.",
      ],
      solutionSteps: [
        "The diagonal energies of $|a,n\\rangle$ and $|b,n+1\\rangle$ are $\\hbar(n+\\frac{1}{2})\\nu \\pm \\frac{\\hbar\\Delta}{2}$, and the off-diagonal coupling is $\\hbar g\\sqrt{n+1}$.",
        "The characteristic equation $(\\lambda - \\frac{\\Delta}{2})(\\lambda + \\frac{\\Delta}{2}) - g^2(n+1) = 0$ yields $\\lambda = \\pm\\frac{1}{2}\\sqrt{\\Delta^2 + 4g^2(n+1)} = \\pm\\frac{\\Omega_n}{2}$.",
        "Defining $\\tan(2\\theta_n) = \\frac{2g\\sqrt{n+1}}{\\Delta}$, the dressed eigenstates are $|+,n\\rangle = \\cos\\theta_n |a,n\\rangle + \\sin\\theta_n |b,n+1\\rangle$ and $|-,n\\rangle = -\\sin\\theta_n |a,n\\rangle + \\cos\\theta_n |b,n+1\\rangle$.",
      ],
      finalAnswerTex: "E_{\\pm, n} = \\hbar\\left(n + \\frac{1}{2}\\right)\\nu \\pm \\frac{\\hbar}{2}\\sqrt{\\Delta^2 + 4g^2(n+1)}, \\qquad \\tan(2\\theta_n) = \\frac{2g\\sqrt{n+1}}{\\Delta}",
      citation: { book: "GK", chapter: 4, section: "4.6", equation: "(4.111)–(4.115)", page: "99–100" },
    },
  ],
};

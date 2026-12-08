import type { ChapterData } from "@/types/study";
import { MIDTERM_CHAPTERS } from "../syllabus";

export const chapter04: ChapterData = {
  meta: MIDTERM_CHAPTERS[3],
  overview:
    "Chapter 4 develops Glauber's quantum theory of photodetection and optical coherence—from first-order field correlations $g^{(1)}(\\tau)$ (Young/Mach-Zehnder interference) to second-order intensity correlations $g^{(2)}(\\tau)$ (Hanbury-Brown–Twiss bunching, antibunching, and Hong-Ou-Mandel two-photon interference at a beam splitter).",
  notationNotes: [
    {
      symbol: "G^{(1)}, g^{(1)}",
      meaning:
        "First-order correlation $G^{(1)}(x_1, x_2) = \\text{Tr}[\\rho E^{(-)}(x_1) E^{(+)}(x_2)]$ and normalized degree of first-order coherence $g^{(1)} = G^{(1)} / \\sqrt{G^{(1)}(x_1,x_1)G^{(1)}(x_2,x_2)}$.",
      citation: { book: "SZ", chapter: 4, section: "4.2–4.3", page: "111–116" },
    },
    {
      symbol: "G^{(2)}, g^{(2)}",
      meaning:
        "Second-order normally ordered correlation $G^{(2)}(x_1, x_2) = \\langle E^{(-)}(x_1) E^{(-)}(x_2) E^{(+)}(x_2) E^{(+)}(x_1)\\rangle$ and $g^{(2)}(\\tau) = \\frac{\\langle a^\\dagger(t) a^\\dagger(t+\\tau) a(t+\\tau) a(t)\\rangle}{\\langle a^\\dagger a\\rangle^2}$.",
      citation: { book: "SZ", chapter: 4, section: "4.2, 4.4", page: "114, 121" },
    },
  ],
  summarySections: [
    {
      id: "ch04-sec1",
      title: "4.2–4.3 Photodetection & First-Order Coherence g⁽¹⁾(τ)",
      body:
        "Ideal photodetectors operate by absorbing photons—so the transition amplitude from $|i\\rangle$ to $|f\\rangle$ is governed by the positive-frequency (annihilation) operator $E^{(+)}(\\mathbf{r},t)$. Summing over all unobserved final field states yields Glauber's counting rate $w_1(\\mathbf{r}, t) \\propto \\langle E^{(-)}(\\mathbf{r},t) E^{(+)}(\\mathbf{r},t)\\rangle = G^{(1)}(\\mathbf{r},t; \\mathbf{r},t)$, which is **normally ordered** so that the vacuum state $|0\\rangle$ produces ZERO dark counts ($E^{(+)}|0\\rangle = 0$).",
      deepDive: [
        "First-order coherence $g^{(1)}(\\tau)$ measures the visibility of field-amplitude interference fringes (Young's double slit, Michelson, or Mach-Zehnder interferometer): $V = |g^{(1)}(\\tau)|$ for equal-intensity arms. Importantly, first-order coherence CANNOT distinguish between a coherent laser, a single-photon Fock state, and filtered chaotic light of the same spectrum! To see the true quantum statistics of photons, we must measure **second-order** (intensity-intensity) correlations $g^{(2)}(\\tau)$.",
      ],
      keyTakeaways: [
        "Why photodetection is normally ordered ($E^{(-)}E^{(+)}$): absorption annihilates a photon via $E^{(+)}$, so vacuum $|0\\rangle$ never triggers a detector despite having $\\langle 0|E^2|0\\rangle \\neq 0$.",
        "First-order coherence $|g^{(1)}(\\tau)| = 1$ means full fringe visibility, regardless of photon statistics (even a single photon interferes with itself in a Mach-Zehnder!).",
      ],
      citation: { book: "SZ", chapter: 4, section: "4.2–4.3", page: "111–119" },
      alsoIn: [{ book: "GK", chapter: 5, section: "5.2–5.3", page: "120–127" }],
      equations: [
        {
          id: "eq-4-2-g1",
          title: "First-Order Quantum Coherence & Fringe Visibility",
          tex: "g^{(1)}(\\tau) = \\frac{\\langle E^{(-)}(t) E^{(+)}(t + \\tau)\\rangle}{\\langle E^{(-)}(t) E^{(+)}(t)\\rangle}, \\qquad 0 \\le |g^{(1)}(\\tau)| \\le 1, \\qquad V = |g^{(1)}(\\tau)|",
          explanation:
            "By the Wiener-Khinchin theorem, $g^{(1)}(\\tau)$ is the Fourier transform of the normalized power spectrum $S(\\omega)$.",
          citation: { book: "SZ", chapter: 4, section: "4.3", page: "115–116" },
          alsoIn: [{ book: "GK", chapter: 5, section: "5.2", equation: "(5.35)", page: "123" }],
        },
      ],
    },
    {
      id: "ch04-sec2",
      title: "4.4 Second-Order Coherence g⁽²⁾(τ), Bunching, Antibunching & Beam Splitters",
      body:
        "A Hanbury-Brown–Twiss (HBT) setup splits light at a 50:50 beam splitter onto two detectors and measures the joint coincidence rate at delay $\\tau$, proportional to the normally ordered second-order correlation $g^{(2)}(\\tau)$. Classically, Cauchy-Schwarz forces TWO strict inequalities: $g^{(2)}(0) \\ge 1$ and $g^{(2)}(0) \\ge g^{(2)}(\\tau)$. Quantum light can violate BOTH!",
      deepDive: [
        "For a single mode at zero delay, $g^{(2)}(0) = \\frac{\\langle a^\\dagger a^\\dagger a a\\rangle}{\\langle a^\\dagger a\\rangle^2} = 1 + \\frac{(\\Delta n)^2 - \\langle n\\rangle}{\\langle n\\rangle^2} = 1 + \\frac{Q}{\\langle n\\rangle}$. Thus: **Thermal/chaotic light** has $g^{(2)}(0) = 2$ (photon bunching—photons prefer to arrive together, $g^{(2)}(\\tau) = 1 + |g^{(1)}(\\tau)|^2$ via the Siegert relation); **Coherent laser light** has $g^{(2)}(\\tau) = 1$ (statistically independent arrivals); and **Single-photon / Fock / resonance-fluorescence light** has $g^{(2)}(0) < 1$ (specifically $0$ for $|1\\rangle$ and a single driven atom—**photon antibunching**, impossible in classical wave theory!).",
        "At a lossless 50:50 beam splitter, the unitary operator transformation $\\binom{a_3}{a_4} = \\frac{1}{\\sqrt{2}}\\binom{1 \\;\\; i}{i \\;\\; 1}\\binom{a_1}{a_2}$ governs both single-photon Mach-Zehnder interference and the **Hong-Ou-Mandel (HOM) effect** (G&K Sec. 9.2; S&Z Sec. 4.4.3): when two identical photons enter opposite input ports $|1, 1\\rangle$ simultaneously, the $|1,1\\rangle$ output cancels destructively ($|1,1\\rangle \\to \\frac{i}{\\sqrt{2}}(|2,0\\rangle + |0,2\\rangle)$), so coincidences drop to ZERO!",
      ],
      keyTakeaways: [
        "Classical Cauchy-Schwarz bounds: $g^{(2)}(0) \\ge 1$ and $g^{(2)}(0) \\ge g^{(2)}(\\tau)$. Violating $g^{(2)}(0) < 1$ (sub-Poissonian) or $g^{(2)}(\\tau) > g^{(2)}(0)$ (antibunching) proves light is quantized.",
        "Three benchmark values of $g^{(2)}(0)$: Coherent = $1$; Single-mode Thermal = $2$; Single-photon $|1\\rangle$ = $0$ (general Fock $|n\\rangle$: $1 - 1/n$).",
        "Hong-Ou-Mandel dip: $P_{11}(\\Delta\\tau) = \\frac{1}{2}[1 - e^{-(\\Delta\\tau/\\tau_c)^2}]$ hits $0$ at $\\Delta\\tau = 0$ because $(t^2 + r^2) = (\\frac{1}{2} - \\frac{1}{2}) = 0$ for a lossless 50:50 BS!",
      ],
      citation: { book: "SZ", chapter: 4, section: "4.4", page: "121–137" },
      alsoIn: [
        { book: "GK", chapter: 5, section: "5.4", page: "127–133" },
        { book: "GK", chapter: 6, section: "6.2–6.3", page: "137–144" },
        { book: "GK", chapter: 9, section: "9.2", page: "217–219" },
      ],
      equations: [
        {
          id: "eq-4-4-g2",
          title: "Single-Mode g⁽²⁾(0) & Link to Photon-Number Variance",
          tex: "g^{(2)}(0) = \\frac{\\langle a^\\dagger a^\\dagger a a\\rangle}{\\langle a^\\dagger a\\rangle^2} = \\frac{\\langle n(n - 1)\\rangle}{\\langle n\\rangle^2} = 1 + \\frac{(\\Delta n)^2 - \\langle n\\rangle}{\\langle n\\rangle^2}",
          explanation:
            "Immediate bridge between intensity interferometry and photon statistics: sub-Poissonian light ($(\\Delta n)^2 < \\langle n\\rangle$) is equivalent to $g^{(2)}(0) < 1$.",
          citation: { book: "SZ", chapter: 4, section: "4.4.4", page: "134–136" },
          alsoIn: [{ book: "GK", chapter: 5, section: "5.4", equation: "(5.73)", page: "130" }],
        },
        {
          id: "eq-4-hom",
          title: "Lossless 50:50 Beam Splitter & Hong-Ou-Mandel Output State",
          tex: "\\begin{pmatrix} a_3^\\dagger \\\\ a_4^\\dagger \\end{pmatrix} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & i \\\\ i & 1 \\end{pmatrix}\\begin{pmatrix} a_1^\\dagger \\\\ a_2^\\dagger \\end{pmatrix} \\implies |1_1, 1_2\\rangle \\xrightarrow{\\text{50:50 BS}} \\frac{i}{\\sqrt{2}}\\left(|2_3, 0_4\\rangle + |0_3, 2_4\\rangle\\right)",
          explanation:
            "Both photons ALWAYS exit together through the same port (bosonic coalescence), yielding zero coincidence counts ($P_{11}(0) = 0$).",
          citation: { book: "GK", chapter: 6, section: "6.2", equation: "(6.15)", page: "139" },
          alsoIn: [{ book: "GK", chapter: 9, section: "9.2", equation: "(9.12)", page: "218" }],
        },
      ],
    },
  ],
  derivations: [
    {
      id: "deriv-ch04-hom",
      title: "Hong-Ou-Mandel Two-Photon Destructive Interference (Explicit Algebra)",
      subtitle:
        "Transform $|1_1, 1_2\\rangle = a_1^\\dagger a_2^\\dagger |0, 0\\rangle$ through a lossless 50:50 beam splitter and watch the $|1_3, 1_4\\rangle$ amplitude vanish identically.",
      citation: { book: "GK", chapter: 6, section: "6.2", page: "139–141" },
      alsoIn: [{ book: "GK", chapter: 9, section: "9.2", page: "217–219" }],
      steps: [
        {
          title: "Invert the unitary 50:50 beam-splitter matrix",
          explanation:
            "A lossless symmetric 50:50 beam splitter maps input operators $(a_1, a_2)$ to outputs $(a_3, a_4)$ via $a_3 = \\frac{1}{\\sqrt{2}}(a_1 + i a_2)$ and $a_4 = \\frac{1}{\\sqrt{2}}(i a_1 + a_2)$ (the factor $i$ is the $\\pi/2$ phase shift upon reflection required by unitarity $U^\\dagger U = I$). Solving for $a_1^\\dagger, a_2^\\dagger$:",
          tex: "a_1^\\dagger = \\frac{1}{\\sqrt{2}}(a_3^\\dagger + i a_4^\\dagger), \\qquad a_2^\\dagger = \\frac{1}{\\sqrt{2}}(i a_3^\\dagger + a_4^\\dagger)",
          mathNote:
            "Check unitarity: $[a_3, a_3^\\dagger] = \\frac{1}{2}(1 + 1) = 1$, $[a_3, a_4^\\dagger] = \\frac{1}{2}(-i + i) = 0$. The relative $\\pi/2$ reflection phase is mandatory to preserve bosonic commutators!",
          citation: { book: "GK", chapter: 6, section: "6.2", equation: "(6.13)–(6.15)", page: "139" },
        },
        {
          title: "Expand the two-photon input state |1₁, 1₂⟩ = a₁† a₂† |0, 0⟩",
          explanation:
            "Substitute Step 1 directly into $a_1^\\dagger a_2^\\dagger |0, 0\\rangle$ and multiply out all four terms (since $[a_3^\\dagger, a_4^\\dagger] = 0$, output creation operators commute):",
          tex: "|1_1, 1_2\\rangle = \\frac{1}{2}(a_3^\\dagger + i a_4^\\dagger)(i a_3^\\dagger + a_4^\\dagger)|0, 0\\rangle = \\frac{1}{2}\\Big[ i (a_3^\\dagger)^2 + \\underbrace{(1 + i^2)}_{0} a_3^\\dagger a_4^\\dagger + i (a_4^\\dagger)^2 \\Big]|0, 0\\rangle",
          mathNote:
            "The $+1$ term is (both photons transmitted) and the $i^2 = -1$ term is (both photons reflected). Because the photons are indistinguishable, these two quantum amplitudes interfere destructively: $1 + (-1) = 0$!",
          citation: { book: "GK", chapter: 6, section: "6.2", equation: "(6.17)", page: "140" },
        },
        {
          title: "Apply (a†)²|0⟩ = √2 |2⟩ to get the normalized output",
          explanation:
            "Convert the surviving pair terms into normalized Fock states:",
          tex: "|\\psi_{\\text{out}}\\rangle = \\frac{i}{2}\\left(\\sqrt{2}|2_3, 0_4\\rangle + \\sqrt{2}|0_3, 2_4\\rangle\\right) = \\frac{i}{\\sqrt{2}}\\left(|2_3, 0_4\\rangle + |0_3, 2_4\\rangle\\right)",
          mathNote:
            "Probability of coincidence $P_{11} = |\\langle 1_3, 1_4|\\psi_{\\text{out}}\\rangle|^2 = 0$, while $P_{20} = P_{02} = \\frac{1}{2}$ (conservation: $\\frac{1}{2} + \\frac{1}{2} = 1$).",
          citation: { book: "GK", chapter: 6, section: "6.2", equation: "(6.18)", page: "140" },
        },
      ],
    },
    {
      id: "deriv-ch04-classical-bound",
      title: "Proof of the Classical Inequality g⁽²⁾(0) ≥ 1 & Why Quantum Light Breaks It",
      subtitle:
        "Show why any classical intensity fluctuation (or positive $P(\\alpha)$) forces $g^{(2)}(0) \\ge 1$.",
      citation: { book: "SZ", chapter: 4, section: "4.4.4", page: "134–136" },
      alsoIn: [{ book: "GK", chapter: 5, section: "5.4", page: "128–131" }],
      steps: [
        {
          title: "Write g⁽²⁾(0) in terms of the Glauber-Sudarshan P-representation",
          explanation:
            "Because $a^\\dagger a^\\dagger a a$ is normally ordered, use $\\langle a^{\\dagger m} a^n\\rangle = \\int d^2\\alpha\\, P(\\alpha, \\alpha^*) (\\alpha^*)^m \\alpha^n$:",
          tex: "g^{(2)}(0) - 1 = \\frac{\\langle a^\\dagger a^\\dagger a a\\rangle - \\langle a^\\dagger a\\rangle^2}{\\langle a^\\dagger a\\rangle^2} = \\frac{1}{\\bar{n}^2} \\int d^2\\alpha\\, P(\\alpha, \\alpha^*) \\left( |\\alpha|^2 - \\bar{n} \\right)^2",
          mathNote:
            "Check the algebra: $\\int P (|\\alpha|^4 - 2\\bar{n}|\\alpha|^2 + \\bar{n}^2) = \\langle a^\\dagger a^\\dagger a a\\rangle - 2\\bar{n}^2 + \\bar{n}^2 = \\langle a^\\dagger a^\\dagger a a\\rangle - \\bar{n}^2$.",
        },
        {
          title: "Deduce the classical bound & nonclassical violation",
          explanation:
            "Since $(|\\alpha|^2 - \\bar{n})^2 \\ge 0$ everywhere, ANY classical state with $P(\\alpha, \\alpha^*) \\ge 0$ MUST satisfy $g^{(2)}(0) - 1 \\ge 0 \\implies g^{(2)}(0) \\ge 1$.",
          tex: "P(\\alpha, \\alpha^*) \\ge 0 \\implies g^{(2)}(0) \\ge 1 \\qquad \\text{whereas} \\qquad g^{(2)}(0) < 1 \\implies P \\text{ must be negative/singular!}",
          mathNote:
            "For Fock $|n\\rangle$, $\\langle a^\\dagger a^\\dagger a a\\rangle = \\langle n(n-1)\\rangle = n^2 - n$, so $g^{(2)}(0) = 1 - \\frac{1}{n} < 1$ (and $0$ for $|1\\rangle$), directly violating the classical bound.",
        },
      ],
    },
  ],
  flashcards: [
    {
      id: "fc-ch04-1",
      front: "What are the two classical inequalities for $g^{(2)}(\\tau)$ that quantum light can violate?",
      back: "(1) $g^{(2)}(0) \\ge 1$ (violated by sub-Poissonian light like $|1\\rangle$, where $g^{(2)}(0) = 0$); (2) $g^{(2)}(0) \\ge g^{(2)}(\\tau)$ (violated by photon antibunching, where $g^{(2)}(\\tau)$ rises above $g^{(2)}(0)$).",
      citation: { book: "SZ", chapter: 4, section: "4.4.4", page: "134–136" },
    },
    {
      id: "fc-ch04-2",
      front: "What is the Siegert relation linking $g^{(2)}(\\tau)$ and $g^{(1)}(\\tau)$ for chaotic (thermal) light?",
      back: "$g^{(2)}(\\tau) = 1 + |g^{(1)}(\\tau)|^2$. At $\\tau = 0$, $|g^{(1)}(0)| = 1 \\implies g^{(2)}(0) = 2$ (bunching); as $\\tau \\to \\infty$, $g^{(2)}(\\infty) = 1$.",
      citation: { book: "GK", chapter: 5, section: "5.4", equation: "(5.64)", page: "129" },
    },
    {
      id: "fc-ch04-3",
      front: "Why do coincidences vanish at $\\Delta\\tau = 0$ in the Hong-Ou-Mandel interferometer?",
      back: "The two indistinguishable paths leading to $|1_3, 1_4\\rangle$—both photons transmitted ($+1/2$) and both reflected ($i^2/2 = -1/2$)—destructively interfere and cancel identically.",
      citation: { book: "GK", chapter: 9, section: "9.2", page: "217–219" },
    },
  ],
  quiz: [
    {
      id: "q-ch04-1",
      prompt: "A light source is measured in an HBT setup to have $g^{(2)}(0) = 0.2$ and $g^{(2)}(\\tau \\to \\infty) = 1$. What can you conclude?",
      options: [
        "It is a thermal source with narrow linewidth.",
        "It is a classical laser with amplitude jitter.",
        "It is nonclassical, sub-Poissonian, and antibunched—its Glauber-Sudarshan $P$-function cannot be non-negative.",
        "Its first-order coherence $|g^{(1)}(0)|$ must be $0.2$.",
      ],
      correctIndex: 2,
      explanation:
        "Any classical field satisfies $g^{(2)}(0) \\ge 1$. Measuring $g^{(2)}(0) = 0.2 < 1$ proves the light is nonclassical and antibunched.",
      citation: { book: "SZ", chapter: 4, section: "4.4.4", page: "134–136" },
    },
    {
      id: "q-ch04-2",
      prompt: "Two identical single photons enter opposite input ports of a lossless 50:50 beam splitter simultaneously. What is the output state?",
      options: [
        "$\\frac{1}{\\sqrt{2}}(|1,1\\rangle + |2,0\\rangle)$",
        "$\\frac{i}{\\sqrt{2}}(|2,0\\rangle + |0,2\\rangle)$",
        "$|1,1\\rangle$",
        "$|2,0\\rangle$",
      ],
      correctIndex: 1,
      explanation:
        "The $|1,1\\rangle$ coincidence amplitude cancels ($1 + i^2 = 0$), leaving the bunched NOON-like state $\\frac{i}{\\sqrt{2}}(|2,0\\rangle + |0,2\\rangle)$.",
      citation: { book: "GK", chapter: 6, section: "6.2", equation: "(6.18)", page: "140" },
    },
  ],
  problems: [
    {
      id: "prob-ch04-1",
      title: "Mach-Zehnder Interferometer with a Single Photon |1, 0⟩",
      difficulty: "Core",
      statement:
        "A single photon enters port 1 of a Mach-Zehnder interferometer ($|1_1, 0_2\\rangle$) made of two identical lossless 50:50 beam splitters with a phase shifter $e^{i\\phi}$ in the upper arm. Propagate the creation operator step by step to find the output probabilities $P_{D1}(\\phi)$ and $P_{D2}(\\phi)$.",
      hints: [
        "After BS1: $a_1^\\dagger \\to \\frac{1}{\\sqrt{2}}(a_u^\\dagger + i a_l^\\dagger)$.",
        "Phase shifter in upper arm multiplies $a_u^\\dagger \\to e^{i\\phi} a_u^\\dagger$.",
        "After BS2: $a_u^\\dagger \\to \\frac{1}{\\sqrt{2}}(a_{D1}^\\dagger + i a_{D2}^\\dagger)$ and $a_l^\\dagger \\to \\frac{1}{\\sqrt{2}}(i a_{D1}^\\dagger + a_{D2}^\\dagger)$.",
      ],
      solutionSteps: [
        "After BS1 and phase shift: $|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}(e^{i\\phi} a_u^\\dagger + i a_l^\\dagger)|0, 0\\rangle$.",
        "Apply BS2: $|\\psi_{\\text{out}}\\rangle = \\frac{1}{2}\\left[e^{i\\phi}(a_{D1}^\\dagger + i a_{D2}^\\dagger) + i(i a_{D1}^\\dagger + a_{D2}^\\dagger)\\right]|0,0\\rangle = \\frac{1}{2}\\left[(e^{i\\phi} - 1)|1,0\\rangle + i(e^{i\\phi} + 1)|0,1\\rangle\\right]$.",
        "Take squared moduli: $P_{D1}(\\phi) = \\frac{1}{4}|e^{i\\phi} - 1|^2 = \\sin^2(\\phi/2)$ and $P_{D2}(\\phi) = \\frac{1}{4}|e^{i\\phi} + 1|^2 = \\cos^2(\\phi/2)$, summing to $1$ with 100% fringe visibility!",
      ],
      finalAnswerTex: "P_{D1}(\\phi) = \\sin^2\\!\\left(\\frac{\\phi}{2}\\right), \\qquad P_{D2}(\\phi) = \\cos^2\\!\\left(\\frac{\\phi}{2}\\right)",
      citation: { book: "GK", chapter: 6, section: "6.3", equation: "(6.26)", page: "143" },
    },
  ],
};

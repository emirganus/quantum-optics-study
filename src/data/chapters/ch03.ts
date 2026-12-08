import type { ChapterData } from "@/types/study";
import { MIDTERM_CHAPTERS } from "../syllabus";

export const chapter03: ChapterData = {
  meta: MIDTERM_CHAPTERS[2],
  overview:
    "Chapter 3 bridges quantum operator algebra and classical phase-space statistics via the three canonical quasi-probability distributions: Glauber-Sudarshan $P(\\alpha, \\alpha^*)$ (normal ordering), Wigner-Weyl $W(\\alpha, \\alpha^*)$ (symmetric/Weyl ordering), and Husimi $Q(\\alpha, \\alpha^*)$ (antinormal ordering), together with the single-mode thermal radiation field.",
  notationNotes: [
    {
      symbol: "P(\\alpha, \\alpha^*)",
      meaning:
        "Glauber-Sudarshan diagonal coherent-state weight: $\\rho = \\int d^2\\alpha\\,P(\\alpha, \\alpha^*)|\\alpha\\rangle\\langle\\alpha|$. Evaluates normally ordered averages $\\langle a^{\\dagger m} a^n\\rangle$.",
      citation: { book: "SZ", chapter: 3, section: "3.1", equation: "(3.1.1)", page: "73" },
    },
    {
      symbol: "Q(\\alpha, \\alpha^*)",
      meaning:
        "Husimi $Q$-function: $Q(\\alpha, \\alpha^*) = \\frac{1}{\\pi}\\langle\\alpha|\\rho|\\alpha\\rangle \\ge 0$ everywhere. Evaluates antinormally ordered averages $\\langle a^n a^{\\dagger m}\\rangle$.",
      citation: { book: "SZ", chapter: 3, section: "3.2", equation: "(3.2.2)", page: "79" },
    },
    {
      symbol: "W(\\alpha, \\alpha^*)",
      meaning:
        "Wigner-Weyl distribution: real and normalized to 1, evaluates symmetrically ordered products, and can become **negative** for nonclassical states (e.g., Fock $|n\\ge 1\\rangle$).",
      citation: { book: "SZ", chapter: 3, section: "3.3", page: "81–83" },
    },
  ],
  summarySections: [
    {
      id: "ch03-sec1",
      title: "3.1 Thermal Fields & the Glauber-Sudarshan P-Representation",
      body:
        "A single-mode radiation field in thermal equilibrium with cavity walls at temperature $T$ is a statistical mixture of Fock states $\\rho_{\\text{th}} = Z^{-1} e^{-\\mathscr{H}/(k_B T)} = \\sum_{n=0}^\\infty P_{\\text{th}}(n)|n\\rangle\\langle n|$, where $P_{\\text{th}}(n) = \\bar{n}^n/(1+\\bar{n})^{n+1}$ is the Bose-Einstein (geometric) distribution peaking at $n = 0$ with super-Poissonian variance $(\\Delta n)^2 = \\bar{n}^2 + \\bar{n}$ and $g^{(2)}(0) = 2$.",
      deepDive: [
        "Glauber and Sudarshan showed that ANY density operator can be expanded diagonally in coherent states as $\\rho = \\int d^2\\alpha\\,P(\\alpha, \\alpha^*)|\\alpha\\rangle\\langle\\alpha|$. Its superpower is that any **normally ordered** operator expectation value reduces to a classical phase-space average: $\\langle a^{\\dagger m} a^n\\rangle = \\int d^2\\alpha\\,P(\\alpha, \\alpha^*) (\\alpha^*)^m \\alpha^n$.",
        "Crucially, $P(\\alpha, \\alpha^*)$ provides the sharpest mathematical boundary between **classical** and **nonclassical** light! For a coherent state $|\\alpha_0\\rangle$, $P = \\delta^{(2)}(\\alpha - \\alpha_0)$; for a thermal state, $P = \\frac{1}{\\pi\\bar{n}}e^{-|\\alpha|^2/\\bar{n}}$ (a smooth positive Gaussian!). Whenever $P(\\alpha, \\alpha^*)$ becomes negative or more singular than a $\\delta$-function (like Fock states, where $P_n \\propto \\frac{\\partial^{2n}}{\\partial\\alpha^n\\partial\\alpha^{*n}}\\delta^{(2)}(\\alpha)$, S&Z Eq. 3.1.30, p. 79), the state has **no classical counterpart**.",
      ],
      keyTakeaways: [
        "Thermal photon distribution $P_{\\text{th}}(n) = \\frac{\\bar{n}^n}{(1+\\bar{n})^{n+1}}$ ALWAYS peaks at $n = 0$ regardless of how large $\\bar{n}$ is.",
        "Classical light $\\iff P(\\alpha, \\alpha^*) \\ge 0$ and no more singular than $\\delta^{(2)}$. Nonclassical light (Fock, squeezed, antibunched) $\\iff P$ is negative or wildly singular.",
        "Normal ordering ($a^\\dagger$ left of $a$) $\\leftrightarrow P$-function; Symmetric ordering $\\leftrightarrow W$-function; Antinormal ordering ($a$ left of $a^\\dagger$) $\\leftrightarrow Q$-function.",
      ],
      citation: { book: "SZ", chapter: 3, section: "3.1", page: "73–79" },
      alsoIn: [
        { book: "GK", chapter: 2, section: "2.5", page: "25–29" },
        { book: "Meystre", chapter: 2, section: "2.3.1, 2.5", page: "40–44, 63–69" },
      ],
      equations: [
        {
          id: "eq-3-1-thermal",
          title: "Single-Mode Thermal Density Operator, Mean Photon Number & P-Function",
          tex: "\\rho_{\\text{th}} = \\sum_{n=0}^{\\infty} \\frac{\\bar{n}^n}{(1 + \\bar{n})^{n+1}} |n\\rangle\\langle n|, \\qquad \\bar{n} = \\frac{1}{e^{\\hbar\\nu/(k_B T)} - 1}, \\qquad P_{\\text{th}}(\\alpha, \\alpha^*) = \\frac{1}{\\pi\\bar{n}} \\exp\\!\\left(-\\frac{|\\alpha|^2}{\\bar{n}}\\right)",
          explanation:
            "A thermal state is simply a classical Gaussian ensemble of coherent states with random phase and mean intensity $\\bar{n}$.",
          symbolBreakdown: [
            "$(\\Delta n)^2 = \\bar{n}^2 + \\bar{n}$: first term $\\bar{n}^2$ is classical wave-interference bunching; second term $\\bar{n}$ is quantum photon shot noise.",
            "$g^{(2)}(0) = 2$: photons in thermal light arrive in bunches.",
          ],
          citation: { book: "SZ", chapter: 3, section: "3.1.2", equation: "(3.1.23)–(3.1.25)", page: "77–78" },
          alsoIn: [{ book: "GK", chapter: 2, section: "2.5", equation: "(2.141)–(2.148)", page: "26–27" }],
        },
        {
          id: "eq-3-1-fock-p",
          title: "Singular P-Representation of a Fock State |n⟩",
          tex: "P_n(\\alpha, \\alpha^*) = \\frac{e^{|\\alpha|^2}}{n!} \\frac{\\partial^{2n}}{\\partial\\alpha^n \\partial\\alpha^{*n}} \\delta^{(2)}(\\alpha)",
          explanation:
            "For any $n \\ge 1$, derivatives of $\\delta^{(2)}(\\alpha)$ are non-positive generalized distributions—proving Fock states are deeply nonclassical.",
          citation: { book: "SZ", chapter: 3, section: "3.1.2", equation: "(3.1.30)", page: "79" },
        },
      ],
    },
    {
      id: "ch03-sec2",
      title: "3.2–3.4 Husimi Q-Function, Wigner-Weyl Distribution & s-Ordered Smoothing",
      body:
        "Because $P(\\alpha, \\alpha^*)$ is often too singular to plot for nonclassical states, we introduce two smoother quasi-probability distributions: the Wigner-Weyl distribution $W(\\alpha, \\alpha^*)$ and the Husimi $Q$-function $Q(\\alpha, \\alpha^*) = \\frac{1}{\\pi}\\langle\\alpha|\\rho|\\alpha\\rangle$. All three belong to Cahill-Glauber's unified $s$-ordered family ($s = +1$ for $P$, $s = 0$ for $W$, $s = -1$ for $Q$), where each step down in $s$ convolves the distribution with a Gaussian kernel.",
      deepDive: [
        "The **Husimi $Q$-function** is ALWAYS real, bounded ($0 \\le Q \\le 1/\\pi$), smooth, and strictly non-negative because $Q = \\frac{1}{\\pi}\\langle\\alpha|\\rho|\\alpha\\rangle$ is the overlap with a coherent state. However, this extra Gaussian smoothing washes out fine quantum interference fringes.",
        "The **Wigner function** $W(x, p)$ strikes the golden balance: it is always real and smooth (never singular like $P$), its marginals reproduce the exact measurable quadrature probability distributions ($\\int W(x,p)\\,dp = |\\psi(x)|^2$ and $\\int W(x,p)\\,dx = |\\tilde{\\psi}(p)|^2$), AND it retains **negative regions** for non-Gaussian quantum states like Fock $|n\\ge 1\\rangle$ ($W_1(0,0) = -1/\\pi < 0$)! By Hudson's theorem, the only pure states with everywhere non-negative Wigner functions are Gaussian states (coherent and squeezed states).",
      ],
      keyTakeaways: [
        "Hierarchy of smoothness: $P$ (most singular) $\\xrightarrow{\\text{Gaussian blur}}$ $W$ (smooth, can be negative) $\\xrightarrow{\\text{Gaussian blur}}$ $Q$ (always $\\ge 0$).",
        "Wigner marginals are true quantum probabilities: $\\int W(x, p)\\,dp = \\langle x|\\rho|x\\rangle$ and $\\int W(x, p)\\,dx = \\langle p|\\rho|p\\rangle$.",
        "Wigner function of Fock $|n\\rangle$: $W_n(x,p) = \\frac{(-1)^n}{\\pi}e^{-(x^2+p^2)} L_n(2(x^2+p^2))$ has $W_n(0,0) = (-1)^n/\\pi$ (negative for every odd $n$!).",
      ],
      citation: { book: "SZ", chapter: 3, section: "3.2–3.4", page: "79–86" },
      alsoIn: [
        { book: "GK", chapter: 3, section: "3.7–3.8", page: "59–70" },
        { book: "Meystre", chapter: 2, section: "2.5", page: "63–69" },
      ],
      equations: [
        {
          id: "eq-3-2-q",
          title: "Husimi Q-Function & Convolution Connection to P",
          tex: "Q(\\alpha, \\alpha^*) = \\frac{1}{\\pi}\\langle\\alpha|\\rho|\\alpha\\rangle = \\frac{1}{\\pi}\\int d^2\\beta\\, P(\\beta, \\beta^*) e^{-|\\alpha - \\beta|^2}, \\qquad \\int d^2\\alpha\\, Q(\\alpha, \\alpha^*) = 1",
          explanation:
            "Shows explicitly that $Q$ is the Gaussian Weierstrass transform (convolution) of $P$—smoothing away every singularity and negative dip.",
          citation: { book: "SZ", chapter: 3, section: "3.2, 3.4", equation: "(3.2.2)", page: "79, 85" },
        },
        {
          id: "eq-3-3-wigner",
          title: "Wigner-Weyl Distribution (Coordinate & Fock Formulas)",
          tex: "W(x, p) = \\frac{1}{\\pi}\\int_{-\\infty}^{\\infty} dy\\, \\langle x - y | \\rho | x + y \\rangle e^{2 i p y}, \\qquad W_n(x, p) = \\frac{(-1)^n}{\\pi} e^{-(x^2 + p^2)} L_n\\!\\left(2(x^2 + p^2)\\right)",
          explanation:
            "In dimensionless quadratures $\\alpha = (x + ip)/\\sqrt{2}$ (with $[x, p] = i$), $\\iint W(x,p)\\,dx\\,dp = 1$. For $|1\\rangle$, $L_1(u) = 1 - u$, giving $W_1(x,p) = \\frac{1}{\\pi}(2x^2 + 2p^2 - 1)e^{-(x^2+p^2)}$, which dips to $-1/\\pi$ at the origin!",
          symbolBreakdown: [
            "$L_n(u)$: $n$-th Laguerre polynomial ($L_0 = 1$, $L_1 = 1 - u$, $L_2 = 1 - 2u + u^2/2$).",
            "Thermal Wigner function: $W_{\\text{th}}(x,p) = \\frac{1}{\\pi(2\\bar{n}+1)}\\exp\\!\\left(-\\frac{x^2+p^2}{2\\bar{n}+1}\\right)$ (positive Gaussian widening with $\\bar{n}$).",
          ],
          citation: { book: "SZ", chapter: 3, section: "3.3", page: "81–83" },
          alsoIn: [{ book: "GK", chapter: 3, section: "3.7", equation: "(3.112)–(3.118)", page: "63–65" }],
        },
      ],
    },
  ],
  derivations: [
    {
      id: "deriv-ch03-thermal",
      title: "Thermal Photon Distribution, Mean n̄ & Variance (Δn)² = n̄² + n̄",
      subtitle:
        "Explicitly evaluate the geometric partition function $Z$, Bose-Einstein mean $\\bar{n}$, and super-Poissonian variance.",
      citation: { book: "GK", chapter: 2, section: "2.5", equation: "(2.131)–(2.148)", page: "25–27" },
      alsoIn: [{ book: "SZ", chapter: 3, section: "3.1.2", page: "77" }],
      steps: [
        {
          title: "Evaluate the canonical partition function Z",
          explanation:
            "With $E_n = \\hbar\\nu(n + \\frac{1}{2})$ and dimensionless variable $x \\equiv \\frac{\\hbar\\nu}{k_B T} > 0$, sum the geometric series ($e^{-x} < 1$):",
          tex: "Z = \\sum_{n=0}^{\\infty} e^{-E_n/(k_B T)} = e^{-x/2} \\sum_{n=0}^{\\infty} (e^{-x})^n = \\frac{e^{-x/2}}{1 - e^{-x}}",
          mathNote:
            "Because $e^{-x/2}$ appears in both $e^{-E_n/(k_B T)}$ and $Z$, the zero-point energy cancels in $P_n = e^{-E_n/(k_B T)}/Z = (1 - e^{-x}) e^{-nx}$.",
          citation: { book: "GK", chapter: 2, section: "2.5", equation: "(2.134)–(2.137)", page: "25–26" },
        },
        {
          title: "Compute mean photon number n̄ by differentiating the geometric series",
          explanation:
            "Use the identity $\\sum_{n=0}^\\infty n e^{-nx} = -\\frac{d}{dx}\\sum_{n=0}^\\infty e^{-nx} = -\\frac{d}{dx}(1 - e^{-x})^{-1} = \\frac{e^{-x}}{(1 - e^{-x})^2}$:",
          tex: "\\bar{n} = \\sum_{n=0}^{\\infty} n P_n = (1 - e^{-x}) \\frac{e^{-x}}{(1 - e^{-x})^2} = \\frac{e^{-x}}{1 - e^{-x}} = \\frac{1}{e^{x} - 1} = \\frac{1}{e^{\\hbar\\nu/(k_B T)} - 1}",
          citation: { book: "GK", chapter: 2, section: "2.5", equation: "(2.139)–(2.141)", page: "26" },
        },
        {
          title: "Invert for e⁻ˣ in terms of n̄ to get the Bose-Einstein distribution",
          explanation:
            "Solve $\\bar{n} = \\frac{e^{-x}}{1 - e^{-x}} \\implies \\bar{n}(1 - e^{-x}) = e^{-x} \\implies e^{-x}(1 + \\bar{n}) = \\bar{n}$:",
          tex: "e^{-x} = \\frac{\\bar{n}}{1 + \\bar{n}}, \\qquad 1 - e^{-x} = \\frac{1}{1 + \\bar{n}} \\implies P_n = (1 - e^{-x})(e^{-x})^n = \\frac{\\bar{n}^n}{(1 + \\bar{n})^{n+1}}",
          citation: { book: "GK", chapter: 2, section: "2.5", equation: "(2.143)–(2.145)", page: "27" },
        },
        {
          title: "Differentiate once more to get ⟨n²⟩ and (Δn)² = n̄² + n̄",
          explanation:
            "Differentiate $\\sum n e^{-nx} = e^{-x}(1 - e^{-x})^{-2}$ with respect to $-x$:",
          tex: "\\langle n^2\\rangle = -(1 - e^{-x})\\frac{d}{dx}\\left[\\frac{e^{-x}}{(1 - e^{-x})^2}\\right] = \\frac{e^{-x}(1 + e^{-x})}{(1 - e^{-x})^2} = \\bar{n} + 2\\bar{n}^2 \\implies (\\Delta n)^2 = \\langle n^2\\rangle - \\bar{n}^2 = \\bar{n} + \\bar{n}^2",
          mathNote:
            "From $\\langle n(n-1)\\rangle = \\langle n^2\\rangle - \\bar{n} = 2\\bar{n}^2$, we obtain immediately $g^{(2)}(0) = \\frac{2\\bar{n}^2}{\\bar{n}^2} = 2$ for ANY temperature $T > 0$!",
          citation: { book: "GK", chapter: 2, section: "2.5", equation: "(2.147)–(2.148)", page: "27" },
        },
      ],
    },
    {
      id: "deriv-ch03-wigner-fock1",
      title: "Explicit Wigner Function of Single-Photon State |1⟩ (Negativity Proof)",
      subtitle:
        "Compute $W_1(x, p) = \\frac{1}{\\pi}(2x^2 + 2p^2 - 1)e^{-(x^2+p^2)}$ directly from the integral definition.",
      citation: { book: "GK", chapter: 3, section: "3.7", page: "63–65" },
      alsoIn: [{ book: "SZ", chapter: 3, section: "3.3", page: "82" }],
      steps: [
        {
          title: "Insert the n = 1 harmonic oscillator wave function ψ₁(x)",
          explanation:
            "In dimensionless coordinates ($\\hbar = m = \\nu = 1$), the normalized $n = 1$ eigenfunction is $\\psi_1(x) = \\frac{\\sqrt{2}}{\\pi^{1/4}} x e^{-x^2/2}$. Substitute into $W_1(x, p) = \\frac{1}{\\pi}\\int_{-\\infty}^\\infty dy\\, \\psi_1^*(x - y)\\psi_1(x + y) e^{2ipy}$:",
          tex: "W_1(x, p) = \\frac{2}{\\pi^{3/2}} \\int_{-\\infty}^{\\infty} dy\\, (x - y)(x + y) e^{-\\frac{1}{2}(x-y)^2 - \\frac{1}{2}(x+y)^2 + 2ipy}",
          mathNote:
            "Expand the exponent: $-\\frac{1}{2}[(x^2 - 2xy + y^2) + (x^2 + 2xy + y^2)] = -x^2 - y^2$. The cross terms $\\pm 2xy$ cancel identically!",
        },
        {
          title: "Complete the square in y and evaluate the Gaussian integrals",
          explanation:
            "Write $-y^2 + 2ipy = -(y - ip)^2 - p^2$ and shift $u = y - ip$ ($y = u + ip$, $x^2 - y^2 = x^2 - u^2 - 2ipu + p^2$):",
          tex: "W_1(x, p) = \\frac{2}{\\pi^{3/2}} e^{-(x^2 + p^2)} \\int_{-\\infty}^{\\infty} du\\, (x^2 + p^2 - u^2 - 2ipu) e^{-u^2}",
          mathNote:
            "Use the three standard Gaussian integrals: $\\int e^{-u^2}du = \\sqrt{\\pi}$, $\\int u e^{-u^2}du = 0$ (odd), and $\\int u^2 e^{-u^2}du = \\frac{\\sqrt{\\pi}}{2}$.",
        },
        {
          title: "Simplify to reveal the negative dip at the origin",
          explanation:
            "Substitute the three Gaussian integrals into Step 2:",
          tex: "W_1(x, p) = \\frac{2}{\\pi^{3/2}} e^{-(x^2 + p^2)} \\sqrt{\\pi}\\left(x^2 + p^2 - \\frac{1}{2}\\right) = \\frac{1}{\\pi}\\left(2x^2 + 2p^2 - 1\\right) e^{-(x^2 + p^2)}",
          mathNote:
            "At the origin $(x, p) = (0, 0)$, $W_1(0, 0) = -\\frac{1}{\\pi} < 0$! Inside the circle $x^2 + p^2 < \\frac{1}{2}$, $W_1$ is strictly negative—proof that $|1\\rangle$ is nonclassical.",
        },
      ],
    },
  ],
  flashcards: [
    {
      id: "fc-ch03-1",
      front: "Which operator ordering corresponds to $P$, $W$, and $Q$ quasi-probability distributions?",
      back: "$P(\\alpha, \\alpha^*)$: normal ordering ($a^{\\dagger m} a^n$). $W(\\alpha, \\alpha^*)$: symmetric (Weyl) ordering. $Q(\\alpha, \\alpha^*)$: antinormal ordering ($a^n a^{\\dagger m}$).",
      citation: { book: "SZ", chapter: 3, section: "3.1–3.4", page: "73–86" },
    },
    {
      id: "fc-ch03-2",
      front: "Why can the Husimi $Q$-function NEVER be negative, whereas the Wigner function $W$ can?",
      back: "$Q(\\alpha, \\alpha^*) = \\frac{1}{\\pi}\\langle\\alpha|\\rho|\\alpha\\rangle \\ge 0$ because $\\rho$ is a positive-semidefinite density operator. $W$ has less Gaussian smoothing and takes negative values for non-Gaussian quantum states (e.g., $W_1(0,0) = -1/\\pi$).",
      citation: { book: "SZ", chapter: 3, section: "3.2–3.3", equation: "(3.2.2)", page: "79–83" },
    },
    {
      id: "fc-ch03-3",
      front: "What is the Glauber-Sudarshan $P$-function for a coherent state $|\\alpha_0\\rangle$ and for a thermal state with mean $\\bar{n}$?",
      back: "Coherent state: $P = \\delta^{(2)}(\\alpha - \\alpha_0)$. Thermal state: $P = \\frac{1}{\\pi\\bar{n}}e^{-|\\alpha|^2/\\bar{n}}$. Both are non-negative classical distributions.",
      citation: { book: "SZ", chapter: 3, section: "3.1.2", equation: "(3.1.25)", page: "77–78" },
    },
  ],
  quiz: [
    {
      id: "q-ch03-1",
      prompt: "Which of the following states has a Wigner function $W(x, p)$ that takes NEGATIVE values in phase space?",
      options: [
        "Coherent state $|\\alpha\\rangle$",
        "Single-mode thermal state $\\rho_{\\text{th}}$",
        "Squeezed vacuum state $|0, r\\rangle$",
        "Single-photon Fock state $|1\\rangle$",
      ],
      correctIndex: 3,
      explanation:
        "Coherent, thermal, and squeezed states all have positive Gaussian Wigner functions. Fock state $|1\\rangle$ has $W_1(0,0) = -1/\\pi < 0$ (non-Gaussian, nonclassical).",
      citation: { book: "GK", chapter: 3, section: "3.7", page: "64–65" },
    },
    {
      id: "q-ch03-2",
      prompt: "For a single-mode thermal state at temperature $T$ with $\\bar{n} = 5$, which photon number $n$ has the HIGHEST probability $P_{\\text{th}}(n)$?",
      options: ["$n = 5$", "$n = 4$", "$n = 1$", "$n = 0$ (the vacuum!)"],
      correctIndex: 3,
      explanation:
        "$P_{\\text{th}}(n) = \\frac{1}{1+\\bar{n}}\\left(\\frac{\\bar{n}}{1+\\bar{n}}\\right)^n$ decreases monotonically with $n$, so $n = 0$ is ALWAYS the most probable photon number.",
      citation: { book: "GK", chapter: 2, section: "2.5", equation: "(2.145)", page: "27" },
    },
  ],
  problems: [
    {
      id: "prob-ch03-1",
      title: "Husimi Q-Function of a Fock State |n⟩ vs. Thermal State",
      difficulty: "Core",
      statement:
        "Compute the Husimi $Q$-function $Q(\\alpha, \\alpha^*) = \\frac{1}{\\pi}\\langle\\alpha|\\rho|\\alpha\\rangle$ for (a) a Fock state $\\rho = |n\\rangle\\langle n|$, and (b) a thermal state $\\rho_{\\text{th}} = \\sum_n \\frac{\\bar{n}^n}{(1+\\bar{n})^{n+1}}|n\\rangle\\langle n|$. Verify that both integrate to $1$ over $d^2\\alpha$.",
      hints: [
        "Use $|\\langle n|\\alpha\\rangle|^2 = e^{-|\\alpha|^2}|\\alpha|^{2n}/n!$.",
        "For the thermal state, sum the series $\\sum_{n=0}^\\infty \\frac{1}{n!}\\left(\\frac{\\bar{n}|\\alpha|^2}{1+\\bar{n}}\\right)^n = \\exp\\!\\left(\\frac{\\bar{n}|\\alpha|^2}{1+\\bar{n}}\\right)$.",
      ],
      solutionSteps: [
        "For $|n\\rangle$: $Q_n(\\alpha, \\alpha^*) = \\frac{1}{\\pi}|\\langle n|\\alpha\\rangle|^2 = \\frac{1}{\\pi n!}|\\alpha|^{2n} e^{-|\\alpha|^2}$. Integrating in polar coordinates ($d^2\\alpha = r\\,dr\\,d\\phi$, $u = r^2$): $\\frac{2\\pi}{\\pi n!}\\cdot\\frac{1}{2}\\int_0^\\infty u^n e^{-u}du = \\frac{n!}{n!} = 1$.",
        "For $\\rho_{\\text{th}}$: $Q_{\\text{th}}(\\alpha, \\alpha^*) = \\frac{e^{-|\\alpha|^2}}{\\pi(1+\\bar{n})}\\sum_{n=0}^\\infty \\frac{1}{n!}\\left(\\frac{\\bar{n}|\\alpha|^2}{1+\\bar{n}}\\right)^n = \\frac{1}{\\pi(1+\\bar{n})}\\exp\\!\\left(-\\frac{|\\alpha|^2}{1+\\bar{n}}\\right)$.",
        "Notice how $Q_{\\text{th}}$ has width $1 + \\bar{n}$ whereas $P_{\\text{th}}$ has width $\\bar{n}$—the extra $+1$ is the vacuum noise added by antinormal ordering!",
      ],
      finalAnswerTex: "Q_n = \\frac{|\\alpha|^{2n} e^{-|\\alpha|^2}}{\\pi n!}, \\qquad Q_{\\text{th}} = \\frac{1}{\\pi(1+\\bar{n})} e^{-|\\alpha|^2/(1+\\bar{n})}",
      citation: { book: "SZ", chapter: 3, section: "3.2", equation: "(3.2.2)", page: "79–80" },
    },
  ],
};

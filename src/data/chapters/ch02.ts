import type { ChapterData } from "@/types/study";
import { MIDTERM_CHAPTERS } from "../syllabus";

export const chapter02: ChapterData = {
  meta: MIDTERM_CHAPTERS[1],
  overview:
    "Chapter 2 introduces the closest quantum analog to a classical sinusoidal electromagnetic wave—the coherent state $|\\alpha\\rangle$—and then goes beyond classical physics with quadrature-squeezed states $|\\alpha, \\xi\\rangle$, which beat the vacuum shot-noise limit in one field quadrature at the expense of amplified noise in the conjugate quadrature.",
  notationNotes: [
    {
      symbol: "D(\\alpha)",
      meaning:
        "Unitary displacement operator $D(\\alpha) = \\exp(\\alpha a^\\dagger - \\alpha^* a)$ generating $|\\alpha\\rangle = D(\\alpha)|0\\rangle$.",
      citation: { book: "SZ", chapter: 2, section: "2.2", equation: "(2.2.4)–(2.2.5)", page: "50–51" },
    },
    {
      symbol: "X_1, X_2",
      meaning:
        "Hermitian quadrature operators $X_1 = \\frac{1}{2}(a + a^\\dagger)$, $X_2 = \\frac{1}{2i}(a - a^\\dagger)$ with $[X_1, X_2] = i/2$ and Heisenberg bound $\\Delta X_1 \\Delta X_2 \\ge 1/4$.",
      citation: { book: "SZ", chapter: 2, section: "2.6–2.7", page: "60–65" },
    },
    {
      symbol: "S(\\xi)",
      meaning:
        "Unitary squeeze operator $S(\\xi) = \\exp[\\frac{1}{2}(\\xi^* a^2 - \\xi a^{\\dagger 2})]$ with complex squeeze parameter $\\xi = r e^{i\\theta}$ ($r \\ge 0$).",
      citation: { book: "SZ", chapter: 2, section: "2.7", equation: "(2.7.2)–(2.7.3)", page: "63–64" },
    },
  ],
  summarySections: [
    {
      id: "ch02-sec1",
      title: "2.1–2.4 Coherent States: Eigenstates of a & Displaced Vacuum",
      body:
        "A coherent state $|\\alpha\\rangle$ is defined as a right eigenstate of the non-Hermitian annihilation operator: $a|\\alpha\\rangle = \\alpha|\\alpha\\rangle$, where $\\alpha = |\\alpha|e^{i\\phi} \\in \\mathbb{C}$ is an arbitrary complex amplitude. Equivalently, $|\\alpha\\rangle$ is produced by displacing the vacuum state in phase space via the unitary displacement operator $D(\\alpha) = \\exp(\\alpha a^\\dagger - \\alpha^* a)$, or physically by radiating from a classical prescribed current (S&Z Sec. 2.1).",
      deepDive: [
        "Why is $|\\alpha\\rangle$ 'the most classical' quantum state of light? First, its mean electric field oscillates sinusoidally just like a classical wave: $\\langle\\alpha|E(\\mathbf{r},t)|\\alpha\\rangle = 2\\mathscr{E}|\\alpha|\\cos(\\nu t - \\mathbf{k}\\cdot\\mathbf{r} - \\phi)$. Second, its quadrature uncertainties are symmetric and attain the exact Heisenberg minimum ($\\Delta X_1 = \\Delta X_2 = 1/2$, identical to the vacuum!), and it stays a coherent state under free evolution ($e^{-i\\mathscr{H}t/\\hbar}|\\alpha\\rangle = e^{-i\\nu t/2}|\\alpha e^{-i\\nu t}\\rangle$) without wave-packet spreading.",
        "Because $a$ is not Hermitian, distinct coherent states are NOT orthogonal: $|\\langle\\beta|\\alpha\\rangle|^2 = e^{-|\\alpha-\\beta|^2} \\neq 0$. Instead, they form an **overcomplete** basis resolving the identity as $\\frac{1}{\\pi}\\int d^2\\alpha\\,|\\alpha\\rangle\\langle\\alpha| = 1$. Their photon-number distribution is strictly Poissonian ($P(n) = e^{-\\bar{n}}\\bar{n}^n/n!$ with $\\bar{n} = |\\alpha|^2$, $\\Delta n = \\sqrt{\\bar{n}}$, Mandel $Q = 0$, $g^{(2)}(0) = 1$).",
      ],
      keyTakeaways: [
        "Three equivalent definitions of $|\\alpha\\rangle$: (1) $a|\\alpha\\rangle = \\alpha|\\alpha\\rangle$; (2) $|\\alpha\\rangle = D(\\alpha)|0\\rangle$; (3) minimum-uncertainty state with $\\Delta X_1 = \\Delta X_2 = 1/2$.",
        "Overcompleteness: $\\langle\\beta|\\alpha\\rangle = \\exp(-\\frac{1}{2}|\\alpha|^2 - \\frac{1}{2}|\\beta|^2 + \\beta^*\\alpha) \\neq 0$, yet $\\frac{1}{\\pi}\\int d^2\\alpha\\,|\\alpha\\rangle\\langle\\alpha| = 1$.",
        "Relative photon-number fluctuation $\\Delta n / \\langle n\\rangle = 1/\\sqrt{\\bar{n}} = 1/|\\alpha| \\to 0$ as $|\\alpha| \\to \\infty$ (classical intensity limit).",
      ],
      citation: { book: "SZ", chapter: 2, section: "2.2–2.4", page: "48–56" },
      alsoIn: [
        { book: "GK", chapter: 3, section: "3.1–3.5", page: "43–56" },
        { book: "Meystre", chapter: 2, section: "2.3.2", page: "44–48" },
      ],
      equations: [
        {
          id: "eq-2-2-fock",
          title: "Coherent State Expansion in the Fock Basis & Poisson Statistics",
          tex: "|\\alpha\\rangle = e^{-|\\alpha|^2/2} \\sum_{n=0}^{\\infty} \\frac{\\alpha^n}{\\sqrt{n!}} |n\\rangle, \\qquad P(n) = |\\langle n|\\alpha\\rangle|^2 = e^{-|\\alpha|^2}\\frac{|\\alpha|^{2n}}{n!}, \\qquad \\langle n\\rangle = (\\Delta n)^2 = |\\alpha|^2",
          explanation:
            "Every photon-counting experiment on an ideal stabilized laser well above threshold yields this Poisson distribution with $g^{(2)}(0) = 1$.",
          symbolBreakdown: [
            "$\\bar{n} = |\\alpha|^2$: mean photon number; $\\Delta n = \\sqrt{\\bar{n}} = |\\alpha|$: shot-noise photon fluctuation.",
            "Displacement property (Eq. 2.2.11): $D^\\dagger(\\alpha) a D(\\alpha) = a + \\alpha$ and $D^\\dagger(\\alpha) a^\\dagger D(\\alpha) = a^\\dagger + \\alpha^*$.",
          ],
          citation: { book: "SZ", chapter: 2, section: "2.2", equation: "(2.2.3), (2.2.11)", page: "49–51" },
          alsoIn: [{ book: "GK", chapter: 3, section: "3.1", equation: "(3.11)–(3.15)", page: "45" }],
        },
        {
          id: "eq-2-4-overcomplete",
          title: "Non-Orthogonality & Completeness Relation",
          tex: "|\\langle\\beta|\\alpha\\rangle|^2 = e^{-|\\alpha - \\beta|^2}, \\qquad \\frac{1}{\\pi}\\int d^2\\alpha\\, |\\alpha\\rangle\\langle\\alpha| = 1",
          explanation:
            "Two coherent states become approximately orthogonal only when their phase-space separation $|\\alpha - \\beta| \\gg 1$ (much larger than the vacuum uncertainty radius).",
          symbolBreakdown: [
            "$d^2\\alpha \\equiv d(\\text{Re}\\,\\alpha)\\,d(\\text{Im}\\,\\alpha) = r\\,dr\\,d\\phi$ integrated over the entire complex plane.",
          ],
          citation: { book: "SZ", chapter: 2, section: "2.4", equation: "(2.4.3), (2.4.6)", page: "55" },
          alsoIn: [{ book: "GK", chapter: 3, section: "3.5", equation: "(3.52)–(3.55)", page: "53–54" }],
        },
      ],
    },
    {
      id: "ch02-sec2",
      title: "2.5–2.7 Squeezed States, Squeeze Operator & Bogoliubov Transform",
      body:
        "The Heisenberg uncertainty relation $\\Delta X_1 \\Delta X_2 \\ge \\frac{1}{4}$ only constrains the **product** of the two quadrature uncertainties—not each one individually! A squeezed state reduces the variance of one quadrature below the vacuum/coherent shot-noise level ($\\Delta X_1 < \\frac{1}{2}$) while proportionally enlarging the conjugate quadrature ($\\Delta X_2 > \\frac{1}{2}$) so the phase-space uncertainty circle deforms into an ellipse of equal area.",
      deepDive: [
        "Physically, squeezing is generated by two-photon nonlinear interactions such as degenerate parametric down-conversion with interaction Hamiltonian $\\mathscr{H} = i\\hbar(g a^{\\dagger 2} - g^* a^2)$ (S&Z Eq. 2.7.1, p. 63). Its unitary time-evolution operator is the squeeze operator $S(\\xi) = \\exp[\\frac{1}{2}(\\xi^* a^2 - \\xi a^{\\dagger 2})]$ with $\\xi = r e^{i\\theta}$.",
        "Acting with $S(\\xi)$ on the vacuum creates the **squeezed vacuum** $|0, \\xi\\rangle = S(\\xi)|0\\rangle$, which contains **strictly even photon numbers** ($P(2k+1) = 0$) because photons are created in correlated pairs, with nonzero mean photon number $\\langle n\\rangle = \\sinh^2 r$! Applying displacement afterwards produces a **squeezed coherent state** $|\\alpha, \\xi\\rangle = D(\\alpha)S(\\xi)|0\\rangle$, which allows sub-shot-noise phase sensing ($\\Delta\\phi = e^{-r}/\\sqrt{n_l}$, S&Z Eq. 4.4.55, p. 131—used today in LIGO!).",
      ],
      keyTakeaways: [
        "Squeezing condition: a state is squeezed in quadrature $X_\\phi$ whenever $(\\Delta X_\\phi)^2 < \\frac{1}{4}$ (below the vacuum level).",
        "Bogoliubov transformation: $S^\\dagger(\\xi) a S(\\xi) = a\\cosh r - a^\\dagger e^{i\\theta}\\sinh r$ (linearly mixes $a$ and $a^\\dagger$, preserving $[a, a^\\dagger] = 1$ since $\\cosh^2 r - \\sinh^2 r = 1$).",
        "For $\\theta = 0$: $\\Delta X_1 = \\frac{1}{2}e^{-r}$ (squeezed) and $\\Delta X_2 = \\frac{1}{2}e^{+r}$ (anti-squeezed), preserving $\\Delta X_1 \\Delta X_2 = \\frac{1}{4}$.",
        "Squeezed vacuum has $\\langle n\\rangle = \\sinh^2 r$ and $P(2k+1) = 0$ (even-only photon pairs).",
      ],
      citation: { book: "SZ", chapter: 2, section: "2.6–2.7", page: "60–66" },
      alsoIn: [
        { book: "GK", chapter: 7, section: "7.1", page: "150–165" },
        { book: "Meystre", chapter: 2, section: "2.3.3", page: "48–56" },
      ],
      equations: [
        {
          id: "eq-2-7-bogoliubov",
          title: "Squeeze Operator & Bogoliubov Transformation",
          tex: "S(\\xi) = \\exp\\!\\left[\\frac{1}{2}\\left(\\xi^* a^2 - \\xi a^{\\dagger 2}\\right)\\right], \\qquad S^\\dagger(\\xi) a S(\\xi) = a\\cosh r - a^\\dagger e^{i\\theta}\\sinh r",
          explanation:
            "This exact operator identity (proved via Baker-Campbell-Hausdorff) lets you compute any expectation value in $|\\alpha, \\xi\\rangle = D(\\alpha)S(\\xi)|0\\rangle$ purely algebraically.",
          symbolBreakdown: [
            "$\\xi = r e^{i\\theta}$: $r \\ge 0$ sets the squeezing strength ($-20 r\\log_{10} e \\approx 8.686\\,r\\text{ dB}$); $\\theta/2$ sets the orientation angle of the squeezed axis in phase space.",
            "Unitarity: $S^\\dagger(\\xi) = S^{-1}(\\xi) = S(-\\xi)$.",
          ],
          citation: { book: "SZ", chapter: 2, section: "2.7", equation: "(2.7.2)–(2.7.7)", page: "63–64" },
          alsoIn: [{ book: "GK", chapter: 7, section: "7.1", equation: "(7.14)–(7.17)", page: "152" }],
        },
        {
          id: "eq-2-7-var",
          title: "Quadrature Variances of a Squeezed Coherent State",
          tex: "(\\Delta X_1)^2 = \\frac{1}{4}\\left(\\cosh 2r - \\sinh 2r \\cos\\theta\\right), \\qquad (\\Delta X_2)^2 = \\frac{1}{4}\\left(\\cosh 2r + \\sinh 2r \\cos\\theta\\right)",
          explanation:
            "At $\\theta = 0$, $\\cosh 2r - \\sinh 2r = e^{-2r}$, giving $\\Delta X_1 = \\frac{1}{2}e^{-r}$ and $\\Delta X_2 = \\frac{1}{2}e^{+r}$. At $\\theta = \\pi$, the roles of $X_1$ and $X_2$ swap.",
          symbolBreakdown: [
            "Mean photon number of $|\\alpha, \\xi\\rangle$: $\\langle n\\rangle = |\\alpha|^2 + \\sinh^2 r$ (displacement energy + squeezing vacuum pair energy).",
          ],
          citation: { book: "SZ", chapter: 2, section: "2.7.1", equation: "(2.7.11)–(2.7.14)", page: "65" },
          alsoIn: [{ book: "GK", chapter: 7, section: "7.1", equation: "(7.23)", page: "153" }],
        },
      ],
    },
  ],
  derivations: [
    {
      id: "deriv-ch02-coherent",
      title: "Coherent State Fock Expansion, Displacement & Poisson Statistics",
      subtitle:
        "Explicitly solve $a|\\alpha\\rangle = \\alpha|\\alpha\\rangle$, prove $D^\\dagger(\\alpha)aD(\\alpha) = a + \\alpha$, and verify $(\\Delta n)^2 = \\langle n\\rangle = |\\alpha|^2$.",
      citation: { book: "SZ", chapter: 2, section: "2.2", page: "49–51" },
      alsoIn: [{ book: "GK", chapter: 3, section: "3.1–3.2", page: "43–49" }],
      steps: [
        {
          title: "Expand |α⟩ in the complete Fock basis and apply a",
          explanation:
            "Write $|\\alpha\\rangle = \\sum_{n=0}^\\infty c_n |n\\rangle$ and act on both sides with $a$, using $a|0\\rangle = 0$ and $a|n\\rangle = \\sqrt{n}|n-1\\rangle$:",
          tex: "a|\\alpha\\rangle = \\sum_{n=1}^{\\infty} c_n \\sqrt{n}|n-1\\rangle = \\sum_{m=0}^{\\infty} c_{m+1}\\sqrt{m+1}|m\\rangle = \\alpha\\sum_{m=0}^{\\infty} c_m |m\\rangle",
          mathNote:
            "Relabeling $m = n - 1$ aligns both sums over $|m\\rangle$. Matching coefficients of orthonormal $|m\\rangle$ gives the recurrence $c_{m+1} = \\frac{\\alpha}{\\sqrt{m+1}} c_m$.",
          citation: { book: "SZ", chapter: 2, section: "2.2", equation: "(2.2.1)–(2.2.2)", page: "49" },
        },
        {
          title: "Iterate the recurrence and normalize to fix c₀",
          explanation:
            "Iterating $c_n = \\frac{\\alpha^n}{\\sqrt{n!}} c_0$ and imposing $\\langle\\alpha|\\alpha\\rangle = \\sum_{n=0}^\\infty |c_n|^2 = 1$:",
          tex: "|c_0|^2 \\sum_{n=0}^{\\infty} \\frac{|\\alpha|^{2n}}{n!} = |c_0|^2 e^{|\\alpha|^2} = 1 \\implies c_0 = e^{-|\\alpha|^2/2} \\implies |\\alpha\\rangle = e^{-|\\alpha|^2/2}\\sum_{n=0}^{\\infty}\\frac{\\alpha^n}{\\sqrt{n!}}|n\\rangle",
          mathNote:
            "We used the exact Taylor series $\\sum_{n=0}^\\infty x^n/n! = e^x$ with $x = |\\alpha|^2$.",
          citation: { book: "SZ", chapter: 2, section: "2.2", equation: "(2.2.3)", page: "49" },
        },
        {
          title: "Prove |α⟩ = D(α)|0⟩ via Baker-Campbell-Hausdorff (BCH)",
          explanation:
            "Apply the BCH identity $e^{A + B} = e^A e^B e^{-\\frac{1}{2}[A, B]}$ (valid whenever $[A, B]$ commutes with both $A$ and $B$) to $D(\\alpha) = e^{\\alpha a^\\dagger - \\alpha^* a}$:",
          tex: "D(\\alpha)|0\\rangle = e^{\\alpha a^\\dagger} e^{-\\alpha^* a} e^{-\\frac{1}{2}[\\alpha a^\\dagger, -\\alpha^* a]} |0\\rangle = e^{-|\\alpha|^2/2} e^{\\alpha a^\\dagger} \\underbrace{e^{-\\alpha^* a}|0\\rangle}_{|0\\rangle} = e^{-|\\alpha|^2/2}\\sum_{n=0}^{\\infty} \\frac{\\alpha^n (a^\\dagger)^n}{n!}|0\\rangle = |\\alpha\\rangle",
          mathNote:
            "Check the commutator sign carefully: $[\\alpha a^\\dagger, -\\alpha^* a] = -|\\alpha|^2 [a^\\dagger, a] = +|\\alpha|^2$, so $-\\frac{1}{2}[A,B] = -|\\alpha|^2/2$. Also $e^{-\\alpha^* a}|0\\rangle = (1 - \\alpha^* a + \\dots)|0\\rangle = |0\\rangle$ and $(a^\\dagger)^n|0\\rangle = \\sqrt{n!}|n\\rangle$.",
          citation: { book: "SZ", chapter: 2, section: "2.2", equation: "(2.2.4)–(2.2.5)", page: "50" },
        },
        {
          title: "Prove the displacement identity D†(α) a D(α) = a + α",
          explanation:
            "Use the Hadamard lemma $e^{-\\lambda A} B e^{\\lambda A} = B - \\lambda[A,B] + \\frac{\\lambda^2}{2!}[A,[A,B]] - \\dots$ with $A = \\alpha a^\\dagger - \\alpha^* a$ and $B = a$:",
          tex: "[A, a] = [\\alpha a^\\dagger - \\alpha^* a, a] = \\alpha[a^\\dagger, a] = -\\alpha, \\qquad [A, [A, a]] = [A, -\\alpha] = 0",
          mathNote:
            "Because the first commutator is a $c$-number, the series terminates EXACTLY after two terms: $D^\\dagger(\\alpha) a D(\\alpha) = a - (-\\alpha) = a + \\alpha$!",
          citation: { book: "SZ", chapter: 2, section: "2.2", equation: "(2.2.11)–(2.2.15)", page: "51" },
        },
        {
          title: "Compute ⟨n⟩, ⟨n²⟩, Δn, and g⁽²⁾(0) in |α⟩",
          explanation:
            "Normal-order $n^2 = a^\\dagger a a^\\dagger a = a^\\dagger(a^\\dagger a + 1)a = a^\\dagger a^\\dagger a a + a^\\dagger a$, then use $a|\\alpha\\rangle = \\alpha|\\alpha\\rangle$ and $\\langle\\alpha|a^\\dagger = \\alpha^*\\langle\\alpha|$:",
          tex: "\\langle n\\rangle = \\langle\\alpha|a^\\dagger a|\\alpha\\rangle = |\\alpha|^2, \\qquad \\langle n^2\\rangle = \\langle\\alpha|a^\\dagger a^\\dagger a a + a^\\dagger a|\\alpha\\rangle = |\\alpha|^4 + |\\alpha|^2",
          mathNote:
            "Hence $(\\Delta n)^2 = \\langle n^2\\rangle - \\langle n\\rangle^2 = |\\alpha|^2 = \\langle n\\rangle$ (Poissonian), Mandel $Q = 0$, and $g^{(2)}(0) = \\frac{\\langle a^\\dagger a^\\dagger a a\\rangle}{\\langle a^\\dagger a\\rangle^2} = \\frac{|\\alpha|^4}{|\\alpha|^4} = 1$.",
          citation: { book: "SZ", chapter: 2, section: "2.4", page: "54" },
        },
      ],
    },
    {
      id: "deriv-ch02-squeezing",
      title: "Bogoliubov Transformation & Quadrature Variance of Squeezed States",
      subtitle:
        "Prove $S^\\dagger(\\xi) a S(\\xi) = a\\cosh r - a^\\dagger e^{i\\theta}\\sinh r$ and derive $\\Delta X_1 = \\frac{1}{2}e^{-r}$ explicitly.",
      citation: { book: "SZ", chapter: 2, section: "2.7", page: "63–65" },
      alsoIn: [{ book: "GK", chapter: 7, section: "7.1", page: "152–154" }],
      steps: [
        {
          title: "Set up the Hadamard nested-commutator expansion for S†(ξ) a S(ξ)",
          explanation:
            "Write $S(\\xi) = e^A$ where $A = \\frac{1}{2}(\\xi^* a^2 - \\xi a^{\\dagger 2})$ is anti-Hermitian ($A^\\dagger = -A$, so $S^\\dagger(\\xi) = e^{-A}$). We need $e^{-A} a e^A = a - [A, a] + \\frac{1}{2!}[A, [A, a]] - \\frac{1}{3!}[A, [A, [A, a]]] + \\dots$.",
          tex: "A = \\frac{1}{2}(\\xi^* a^2 - \\xi a^{\\dagger 2}), \\qquad S^\\dagger(\\xi) a S(\\xi) = \\sum_{k=0}^{\\infty} \\frac{(-1)^k}{k!} [A, a]_k",
          citation: { book: "SZ", chapter: 2, section: "2.7", equation: "(2.7.2)", page: "63" },
        },
        {
          title: "Evaluate the first and second nested commutators explicitly",
          explanation:
            "Use $[a^{\\dagger 2}, a] = a^\\dagger[a^\\dagger, a] + [a^\\dagger, a]a^\\dagger = -2a^\\dagger$ and $[a^2, a^\\dagger] = 2a$:",
          tex: "[A, a] = -\\frac{\\xi}{2}[a^{\\dagger 2}, a] = +\\xi a^\\dagger, \\qquad [A, [A, a]] = \\xi [A, a^\\dagger] = \\frac{|\\xi|^2}{2}[a^2, a^\\dagger] = r^2 a",
          mathNote:
            "Here $|\\xi|^2 = r^2$! Every even commutator returns $r^{2m} a$, and every odd commutator returns $r^{2m} \\xi a^\\dagger = r^{2m+1} e^{i\\theta} a^\\dagger$.",
          citation: { book: "SZ", chapter: 2, section: "2.7", equation: "(2.7.6)–(2.7.7)", page: "64" },
        },
        {
          title: "Sum the even and odd Taylor series into cosh r and sinh r",
          explanation:
            "Collect all even-$k$ terms (multiplying $a$) and odd-$k$ terms (multiplying $-e^{i\\theta} a^\\dagger$):",
          tex: "S^\\dagger(\\xi) a S(\\xi) = a\\sum_{m=0}^{\\infty}\\frac{r^{2m}}{(2m)!} - a^\\dagger e^{i\\theta}\\sum_{m=0}^{\\infty}\\frac{r^{2m+1}}{(2m+1)!} = a\\cosh r - a^\\dagger e^{i\\theta}\\sinh r",
          mathNote:
            "Taking the Hermitian conjugate gives $S^\\dagger(\\xi) a^\\dagger S(\\xi) = a^\\dagger\\cosh r - a e^{-i\\theta}\\sinh r$. Verify unitarity: $[a\\cosh r - a^\\dagger e^{i\\theta}\\sinh r, a^\\dagger\\cosh r - a e^{-i\\theta}\\sinh r] = \\cosh^2 r - \\sinh^2 r = 1$.",
          citation: { book: "SZ", chapter: 2, section: "2.7", equation: "(2.7.7)", page: "64" },
        },
        {
          title: "Compute ΔX₁ and ΔX₂ for |0, ξ⟩ = S(ξ)|0⟩ at θ = 0",
          explanation:
            "Transform $X_1 = \\frac{1}{2}(a + a^\\dagger)$ and $X_2 = \\frac{1}{2i}(a - a^\\dagger)$ under $S^\\dagger(r) (\\cdot) S(r)$ for real $\\xi = r$ ($\\theta = 0$):",
          tex: "S^\\dagger(r) X_1 S(r) = \\frac{1}{2}(a + a^\\dagger)(\\cosh r - \\sinh r) = e^{-r} X_1, \\qquad S^\\dagger(r) X_2 S(r) = \\frac{1}{2i}(a - a^\\dagger)(\\cosh r + \\sinh r) = e^{+r} X_2",
          mathNote:
            "Since $\\langle 0|X_1|0\\rangle = \\langle 0|X_2|0\\rangle = 0$ and $\\langle 0|X_1^2|0\\rangle = \\langle 0|X_2^2|0\\rangle = \\frac{1}{4}$, we get immediately $(\\Delta X_1)^2 = \\frac{1}{4}e^{-2r}$ and $(\\Delta X_2)^2 = \\frac{1}{4}e^{+2r}$, so $\\Delta X_1 \\Delta X_2 = \\frac{1}{4}$!",
          citation: { book: "SZ", chapter: 2, section: "2.7.1", equation: "(2.7.14)", page: "65" },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: "fc-ch02-1",
      front: "How is a coherent state $|\\alpha\\rangle$ expanded in Fock states, and what are its photon mean $\\langle n\\rangle$ and variance $(\\Delta n)^2$?",
      back: "$|\\alpha\\rangle = e^{-|\\alpha|^2/2}\\sum_{n=0}^\\infty \\frac{\\alpha^n}{\\sqrt{n!}}|n\\rangle$. Both mean and variance equal $|\\alpha|^2$ (Poissonian), so $\\Delta n = |\\alpha| = \\sqrt{\\bar{n}}$ and $g^{(2)}(0) = 1$.",
      citation: { book: "SZ", chapter: 2, section: "2.2", equation: "(2.2.3)", page: "49" },
    },
    {
      id: "fc-ch02-2",
      front: "What is the overlap $|\\langle\\beta|\\alpha\\rangle|^2$ between two coherent states, and what is their completeness relation?",
      back: "$|\\langle\\beta|\\alpha\\rangle|^2 = e^{-|\\alpha-\\beta|^2} \\neq 0$ (non-orthogonal, overcomplete) and $\\frac{1}{\\pi}\\int d^2\\alpha\\,|\\alpha\\rangle\\langle\\alpha| = 1$.",
      citation: { book: "SZ", chapter: 2, section: "2.4", equation: "(2.4.3), (2.4.6)", page: "55" },
    },
    {
      id: "fc-ch02-3",
      front: "State the Bogoliubov transformation $S^\\dagger(\\xi) a S(\\xi)$ for $\\xi = r e^{i\\theta}$.",
      back: "$S^\\dagger(\\xi) a S(\\xi) = a\\cosh r - a^\\dagger e^{i\\theta}\\sinh r$.",
      citation: { book: "SZ", chapter: 2, section: "2.7", equation: "(2.7.7)", page: "64" },
    },
    {
      id: "fc-ch02-4",
      front: "Why does the squeezed vacuum $|0, \\xi\\rangle$ contain ONLY even photon numbers, and what is its mean photon number $\\langle n\\rangle$?",
      back: "Because $S(\\xi) = \\exp[\\frac{1}{2}(\\xi^* a^2 - \\xi a^{\\dagger 2})]$ creates/annihilates photons strictly in pairs ($a^{\\dagger 2}$). Its mean photon number is $\\langle n\\rangle = \\sinh^2 r$.",
      citation: { book: "GK", chapter: 7, section: "7.1", equation: "(7.34)", page: "155" },
    },
  ],
  quiz: [
    {
      id: "q-ch02-1",
      prompt: "For a coherent state $|\\alpha\\rangle$ with $\\alpha = 3i$, what is the mean photon number $\\langle n\\rangle$ and Mandel $Q$-parameter?",
      options: [
        "$\\langle n\\rangle = 3$, $Q = 0$",
        "$\\langle n\\rangle = 9$, $Q = 0$",
        "$\\langle n\\rangle = 9$, $Q = -1$",
        "$\\langle n\\rangle = 3$, $Q = 3$",
      ],
      correctIndex: 1,
      explanation:
        "$\\langle n\\rangle = |\\alpha|^2 = |3i|^2 = 9$. Every coherent state is Poissonian ($(\\Delta n)^2 = \\langle n\\rangle$), so Mandel $Q = ((\\Delta n)^2 - \\langle n\\rangle)/\\langle n\\rangle = 0$.",
      citation: { book: "SZ", chapter: 2, section: "2.2", page: "49–50" },
    },
    {
      id: "q-ch02-2",
      prompt: "In a squeezed vacuum state $|0, r\\rangle$ with real $r = \\ln 2$ ($\\theta = 0$), what are $\\Delta X_1$ and $\\Delta X_2$?",
      options: [
        "$\\Delta X_1 = 1/4$, $\\Delta X_2 = 1$",
        "$\\Delta X_1 = 1/2$, $\\Delta X_2 = 1/2$",
        "$\\Delta X_1 = 1/8$, $\\Delta X_2 = 2$",
        "$\\Delta X_1 = 1$, $\\Delta X_2 = 1/4$",
      ],
      correctIndex: 0,
      explanation:
        "At $\\theta = 0$, $\\Delta X_1 = \\frac{1}{2}e^{-r} = \\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{4}$ and $\\Delta X_2 = \\frac{1}{2}e^{+r} = \\frac{1}{2}\\cdot 2 = 1$, preserving $\\Delta X_1\\Delta X_2 = 1/4$.",
      citation: { book: "SZ", chapter: 2, section: "2.7.1", equation: "(2.7.14)", page: "65" },
    },
    {
      id: "q-ch02-3",
      prompt: "What is the probability of detecting $n = 3$ photons in a squeezed vacuum state $|0, \\xi\\rangle$?",
      options: [
        "$\\tanh^3 r / \\cosh r$",
        "$e^{-3}/3!$",
        "Exactly $0$",
        "$\\sinh^6 r / (1 + \\sinh^2 r)^4$",
      ],
      correctIndex: 2,
      explanation:
        "Squeezed vacuum is a superposition of even Fock states only ($|0\\rangle, |2\\rangle, |4\\rangle, \\dots$), so $P(2k+1) = 0$ for every odd photon number.",
      citation: { book: "GK", chapter: 7, section: "7.1", equation: "(7.34)", page: "155" },
    },
  ],
  problems: [
    {
      id: "prob-ch02-1",
      title: "Mean Photon Number & Variance of Squeezed Vacuum |0, r⟩",
      difficulty: "Midterm",
      statement:
        "Using the Bogoliubov transformation $S^\\dagger(r) a S(r) = a\\cosh r - a^\\dagger\\sinh r$ (real $r$), compute $\\langle n\\rangle$ and $(\\Delta n)^2$ for the squeezed vacuum $|0, r\\rangle = S(r)|0\\rangle$. Is squeezed vacuum sub-Poissonian or super-Poissonian?",
      hints: [
        "Insert $S^\\dagger S = 1$: $\\langle n\\rangle = \\langle 0|S^\\dagger a^\\dagger S S^\\dagger a S|0\\rangle$.",
        "After expanding, only terms where $a$ sits to the left of $a^\\dagger$ survive on $|0\\rangle$ (using $a|0\\rangle = 0$ and $\\langle 0|a a^\\dagger|0\\rangle = 1$).",
        "For $\\langle n^2\\rangle$, evaluate $\\|S^\\dagger a^\\dagger a S|0\\rangle\\|^2$—note that $(a\\cosh r - a^\\dagger\\sinh r)|0\\rangle = -\\sinh r |1\\rangle$.",
      ],
      solutionSteps: [
        "$\\langle n\\rangle = \\langle 0|(a^\\dagger\\cosh r - a\\sinh r)(a\\cosh r - a^\\dagger\\sinh r)|0\\rangle = \\sinh^2 r\\,\\langle 0|a a^\\dagger|0\\rangle = \\sinh^2 r$.",
        "Act with $\\tilde{n} = S^\\dagger a^\\dagger a S = (a^\\dagger\\cosh r - a\\sinh r)(a\\cosh r - a^\\dagger\\sinh r)$ on $|0\\rangle$: first $(a\\cosh r - a^\\dagger\\sinh r)|0\\rangle = -\\sinh r |1\\rangle$, then applying $(a^\\dagger\\cosh r - a\\sinh r)$ gives $-\\sqrt{2}\\cosh r\\sinh r |2\\rangle + \\sinh^2 r |0\\rangle$.",
        "Take the squared norm: $\\langle n^2\\rangle = \\|\\tilde{n}|0\\rangle\\|^2 = 2\\cosh^2 r\\sinh^2 r + \\sinh^4 r$.",
        "Subtract $\\langle n\\rangle^2 = \\sinh^4 r$: $(\\Delta n)^2 = 2\\cosh^2 r\\sinh^2 r = 2\\bar{n}(\\bar{n} + 1) > \\bar{n}$ — **strongly super-Poissonian** ($g^{(2)}(0) = 3 + 1/\\bar{n} > 2$)!",
      ],
      finalAnswerTex: "\\langle n\\rangle = \\sinh^2 r, \\qquad (\\Delta n)^2 = 2\\cosh^2 r\\sinh^2 r = 2\\bar{n}(\\bar{n} + 1) \\quad (\\text{super-Poissonian})",
      citation: { book: "GK", chapter: 7, section: "7.1", equation: "(7.30)–(7.32)", page: "154–155" },
    },
  ],
};

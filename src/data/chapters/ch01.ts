import type { ChapterData } from "@/types/study";
import { MIDTERM_CHAPTERS } from "../syllabus";

export const chapter01: ChapterData = {
  meta: MIDTERM_CHAPTERS[0],
  overview:
    "Chapter 1 quantizes the free electromagnetic field by mapping each normal mode of a cavity (and free space) onto an independent quantum harmonic oscillator. This produces discrete photon number (Fock) states $|n\\rangle$, an irreducible zero-point energy $\\frac{1}{2}\\hbar\\nu$ per mode, nonzero vacuum electric-field fluctuations, and measurable macroscopic/atomic consequences—specifically the hydrogen Lamb shift (S&Z Sec. 1.3; G&K Sec. 2.6) and the attractive Casimir force (G&K Sec. 2.6; Meystre Sec. 7.5).",
  notationNotes: [
    {
      symbol: "\\nu_j, \\nu_k",
      meaning:
        "Angular frequency (rad/s) in Scully & Zubairy. Note: Gerry & Knight and Meystre use $\\omega_k$ for the exact same angular frequency.",
      citation: { book: "SZ", chapter: 1, section: "1.1.1", page: "3" },
    },
    {
      symbol: "\\mathscr{H}",
      meaning:
        "Radiation field Hamiltonian operator (S&Z uses script $\\mathscr{H}$; G&K and Meystre write $\\hat{H}$).",
      citation: { book: "SZ", chapter: 1, section: "1.1.2", equation: "(1.1.12)", page: "5" },
    },
    {
      symbol: "\\mathscr{E}_j, \\mathscr{E}_{\\mathbf{k}}",
      meaning:
        "Electric field amplitude per photon: $(\\hbar\\nu_j/\\epsilon_0 V)^{1/2}$ in a 1D standing-wave cavity vs. $(\\hbar\\nu_k/2\\epsilon_0 V)^{1/2}$ for 3D running waves. The factor of 2 comes from $\\langle \\sin^2(k_j z)\\rangle = 1/2$ vs. $|e^{i\\mathbf{k}\\cdot\\mathbf{r}}|^2 = 1$.",
      citation: { book: "SZ", chapter: 1, section: "1.1.2", equation: "(1.1.17), (1.1.20)", page: "5–6" },
    },
    {
      symbol: "\\mathbf{H}(\\mathbf{r}, t)",
      meaning:
        "Magnetic field intensity in S&Z (with $\\mathbf{B} = \\mu_0\\mathbf{H}$ in vacuum, $\\mu_0\\epsilon_0 = c^{-2}$). G&K writes $\\hat{\\mathbf{B}}$ directly.",
      citation: { book: "SZ", chapter: 1, section: "1.1", equation: "(1.1.2)", page: "3" },
    },
    {
      symbol: "a_1, a_2",
      meaning:
        "Hermitian quadrature operators in S&Z: $a_1 = \\frac{1}{2}(a + a^\\dagger)$ and $a_2 = \\frac{1}{2i}(a - a^\\dagger)$, obeying $[a_1, a_2] = i/2$ (G&K calls these $\\hat{X}_1, \\hat{X}_2$).",
      citation: { book: "SZ", chapter: 1, section: "1.2", page: "12" },
    },
  ],
  summarySections: [
    {
      id: "ch01-sec1",
      title: "1.1 Quantization of the Free Electromagnetic Field",
      body:
        "To quantize light, we do not invent new quantum postulates—we simply show that the classical free-space Maxwell equations are mathematically identical to an infinite collection of uncoupled 1D harmonic oscillators, one for each spatial mode and polarization. Inside a 1D conducting cavity of length $L$ and transverse area $A$ ($V = LA$), the boundary condition $E_x(0,t) = E_x(L,t) = 0$ restricts the field to discrete standing waves $\\sin(k_j z)$ with $k_j = j\\pi/L$ and eigenfrequency $\\nu_j = c k_j = j\\pi c/L$.",
      deepDive: [
        "When we substitute the standing-wave expansions of $E_x(z,t)$ and $H_y(z,t)$ into the classical field energy $\\mathscr{H} = \\frac{1}{2}\\int_V d\\tau\\,(\\epsilon_0 E_x^2 + \\mu_0 H_y^2)$, orthogonality of $\\sin(k_j z)$ and $\\cos(k_j z)$ eliminates all cross terms between different modes. Each mode $j$ contributes $\\frac{1}{2}(m_j\\nu_j^2 q_j^2 + p_j^2/m_j)$—exact mechanical harmonic oscillator energy where $E_x \\propto q_j$ plays the role of position and $H_y \\propto p_j$ plays the role of momentum.",
        "Because $E_x$ and $H_y$ act like canonical position $q_j$ and momentum $p_j$, promoting $[q_j, p_{j'}] = i\\hbar\\delta_{jj'}$ immediately implies that electric and magnetic field components do not commute! Transforming to dimensionless ladder operators $a_j, a_j^\\dagger$ eliminates the arbitrary dummy mass $m_j$ and exposes the discrete photon structure. Extending to a large 3D cubic box of side $L$ with periodic boundary conditions replaces standing waves by running plane waves $e^{-i\\nu_k t + i\\mathbf{k}\\cdot\\mathbf{r}}$ with two transverse polarizations ($\\mathbf{k}\\cdot\\hat{\\epsilon}_{\\mathbf{k}} = 0$).",
      ],
      keyTakeaways: [
        "Electric field $E_x$ corresponds to oscillator position $q_j$, while magnetic field $H_y$ corresponds to canonical momentum $p_j$—they are conjugate observables.",
        "Watch the factor of 2 in $\\mathscr{E}$: 1D standing-wave cavity has $\\mathscr{E}_j = \\sqrt{\\hbar\\nu_j / (\\epsilon_0 V)}$, while 3D running-wave box has $\\mathscr{E}_{\\mathbf{k}} = \\sqrt{\\hbar\\nu_k / (2\\epsilon_0 V)}$.",
        "Splitting $\\mathbf{E} = \\mathbf{E}^{(+)} + \\mathbf{E}^{(-)}$ separates photon-annihilating ($a_{\\mathbf{k}}$, positive frequency $e^{-i\\nu_k t}$) from photon-creating ($a_{\\mathbf{k}}^\\dagger$, negative frequency $e^{+i\\nu_k t}$) parts—essential for photodetection in Ch. 4.",
        "At equal times, parallel components of $\\mathbf{E}$ and $\\mathbf{H}$ commute ($[E_j, H_j] = 0$), whereas perpendicular components do not commute.",
      ],
      citation: { book: "SZ", chapter: 1, section: "1.1.1–1.1.3", page: "2–8" },
      alsoIn: [
        { book: "GK", chapter: 2, section: "2.1, 2.4", page: "10–25" },
        { book: "Meystre", chapter: 2, section: "2.2", page: "34–40" },
      ],
      equations: [
        {
          id: "eq-1-1-12",
          title: "Quantized Radiation Hamiltonian & Bosonic Commutation Relations",
          tex: "\\mathscr{H} = \\hbar \\sum_j \\nu_j \\left( a_j^\\dagger a_j + \\frac{1}{2} \\right), \\qquad [a_j, a_{j'}^\\dagger] = \\delta_{jj'}, \\qquad [a_j, a_{j'}] = [a_j^\\dagger, a_{j'}^\\dagger] = 0",
          explanation:
            "Every normal mode is an independent bosonic oscillator. The $+\\frac{1}{2}$ term arises directly from non-commutativity: $\\frac{1}{2}(a_j a_j^\\dagger + a_j^\\dagger a_j) = a_j^\\dagger a_j + \\frac{1}{2}$.",
          symbolBreakdown: [
            "$\\nu_j = j\\pi c / L$: angular eigenfrequency of the $j$-th cavity mode (rad/s).",
            "$a_j, a_j^\\dagger$: dimensionless annihilation and creation operators (not Hermitian, so not directly observable).",
            "$\\frac{1}{2}\\hbar\\nu_j$: irreducible zero-point energy of mode $j$ even when $a_j^\\dagger a_j = 0$.",
          ],
          citation: { book: "SZ", chapter: 1, section: "1.1.2", equation: "(1.1.12)–(1.1.14)", page: "5" },
          alsoIn: [{ book: "GK", chapter: 2, section: "2.1", equation: "(2.20)", page: "12" }],
        },
        {
          id: "eq-1-1-15",
          title: "1D Cavity Standing-Wave Electric & Magnetic Field Operators",
          tex: "E_x(z,t) = \\sum_j \\mathscr{E}_j \\left( a_j e^{-i\\nu_j t} + a_j^\\dagger e^{i\\nu_j t} \\right) \\sin(k_j z), \\qquad H_y(z,t) = -i\\epsilon_0 c \\sum_j \\mathscr{E}_j \\left( a_j e^{-i\\nu_j t} - a_j^\\dagger e^{i\\nu_j t} \\right) \\cos(k_j z)",
          explanation:
            "Notice that $E_x$ is proportional to $(a_j e^{-i\\nu_j t} + \\text{H.c.})\\sin(k_j z)$ while $H_y$ is $90^\\circ$ out of phase in both space ($\\cos$ vs. $\\sin$) and operator quadrature ($-i(a_j - a_j^\\dagger)$ vs. $a_j + a_j^\\dagger$).",
          symbolBreakdown: [
            "$\\mathscr{E}_j = (\\hbar \\nu_j / \\epsilon_0 V)^{1/2}$: single-photon electric field amplitude in V/m (Eq. 1.1.17). Smaller cavity volume $V$ amplifies the field per photon.",
            "$k_j = j\\pi/L$ ($j = 1, 2, 3, \\dots$): standing-wave wavenumber satisfying $E_x = 0$ at mirrors $z = 0, L$.",
          ],
          citation: { book: "SZ", chapter: 1, section: "1.1.2", equation: "(1.1.15)–(1.1.17)", page: "5" },
        },
        {
          id: "eq-1-1-27",
          title: "3D Free-Space Running-Wave Field & Mode Density",
          tex: "\\mathbf{E}(\\mathbf{r},t) = \\underbrace{\\sum_{\\mathbf{k},\\lambda} \\hat{\\epsilon}_{\\mathbf{k}}^{(\\lambda)} \\mathscr{E}_{\\mathbf{k}} a_{\\mathbf{k},\\lambda} e^{-i\\nu_k t + i\\mathbf{k}\\cdot\\mathbf{r}}}_{\\mathbf{E}^{(+)}(\\mathbf{r},t)} + \\underbrace{\\sum_{\\mathbf{k},\\lambda} \\hat{\\epsilon}_{\\mathbf{k}}^{(\\lambda)} \\mathscr{E}_{\\mathbf{k}} a_{\\mathbf{k},\\lambda}^\\dagger e^{i\\nu_k t - i\\mathbf{k}\\cdot\\mathbf{r}}}_{\\mathbf{E}^{(-)}(\\mathbf{r},t)}, \\qquad D(\\nu)\\,d\\nu = \\frac{L^3 \\nu^2}{\\pi^2 c^3}\\,d\\nu",
          explanation:
            "In a large periodic cube of volume $V = L^3$, discrete wave vectors $k_i = 2\\pi n_i / L$ pass to a continuum via $\\sum_{\\mathbf{k}} \\to 2(L/2\\pi)^3 \\int d^3k$ (the factor 2 counts the two transverse polarizations $\\lambda = 1, 2$ obeying $\\mathbf{k}\\cdot\\hat{\\epsilon}_{\\mathbf{k}}^{(\\lambda)} = 0$).",
          symbolBreakdown: [
            "$\\mathscr{E}_{\\mathbf{k}} = (\\hbar \\nu_k / 2\\epsilon_0 V)^{1/2}$: running-wave electric field per photon (Eq. 1.1.20).",
            "$D(\\nu)\\,d\\nu = \\frac{V \\nu^2}{\\pi^2 c^3}\\,d\\nu$: number of electromagnetic modes in volume $V$ with angular frequency between $\\nu$ and $\\nu + d\\nu$ (Eq. 1.1.26). Crucial for blackbody radiation, Lamb shift, and spontaneous emission!",
          ],
          citation: { book: "SZ", chapter: 1, section: "1.1.2", equation: "(1.1.20)–(1.1.32)", page: "6–7" },
          alsoIn: [{ book: "GK", chapter: 2, section: "2.4", page: "18–24" }],
        },
        {
          id: "eq-1-1-42",
          title: "Equal-Time E and H Commutation Relations",
          tex: "[E_j(\\mathbf{r},t), H_j(\\mathbf{r}',t)] = 0, \\qquad [E_j(\\mathbf{r},t), H_k(\\mathbf{r}',t)] = -i\\hbar c^2 \\frac{\\partial}{\\partial \\ell} \\delta^{(3)}(\\mathbf{r} - \\mathbf{r}')",
          explanation:
            "Derived using the transverse polarization completeness identity $\\sum_{\\lambda=1}^2 \\epsilon_{\\mathbf{k}i}^{(\\lambda)}\\epsilon_{\\mathbf{k}j}^{(\\lambda)} = \\delta_{ij} - k_i k_j / k^2$ (Eq. 1.1.37). Perpendicular components of $\\mathbf{E}$ and $\\mathbf{H}$ cannot be simultaneously measured at adjacent points.",
          symbolBreakdown: [
            "$(j, k, \\ell)$: cyclic permutation of $(x, y, z)$, e.g. $[E_x(\\mathbf{r},t), H_y(\\mathbf{r}',t)] = -i\\hbar c^2 \\frac{\\partial}{\\partial z}\\delta^{(3)}(\\mathbf{r}-\\mathbf{r}')$.",
            "Taking $\\hbar \\to 0$ restores classical commuting electromagnetic fields.",
          ],
          citation: { book: "SZ", chapter: 1, section: "1.1.3", equation: "(1.1.37)–(1.1.42)", page: "8" },
        },
      ],
    },
    {
      id: "ch01-sec2",
      title: "1.2 Fock (Number) States, Zero-Point Energy & Vacuum Fluctuations",
      body:
        "The eigenstates $|n\\rangle$ of the single-mode Hamiltonian $\\mathscr{H} = \\hbar\\nu(a^\\dagger a + \\frac{1}{2})$ are simultaneously eigenstates of the photon number operator $n = a^\\dagger a$ with non-negative integer eigenvalues $n = 0, 1, 2, \\dots$. Each application of $a^\\dagger$ adds exactly one quantum of energy $\\hbar\\nu$ (creating a photon), while $a$ removes one photon until terminating at the vacuum state $|0\\rangle$ where $a|0\\rangle = 0$.",
      deepDive: [
        "A Fock state $|n\\rangle$ has an exact, sharply defined photon number ($\\Delta n = 0$) and exact energy $E_n = (n + \\frac{1}{2})\\hbar\\nu$, which by number-phase complementarity forces its optical phase to be completely random. Consequently, the expectation value of the electric field operator vanishes identically in every Fock state: $\\langle n|E|n\\rangle = 0$!",
        "Yet the field is NOT identically zero! Computing $\\langle n|E^2|n\\rangle$ produces $2|\\mathscr{E}|^2(n + \\frac{1}{2})$, which stays strictly positive even in the vacuum state $|0\\rangle$ ($\\langle 0|E^2|0\\rangle = |\\mathscr{E}|^2$). Physically, the vacuum is not an empty, quiet void—it seethes with zero-point electromagnetic fluctuations whose RMS amplitude at any mode is $\\Delta E_{\\text{vac}} = |\\mathscr{E}|$.",
      ],
      keyTakeaways: [
        "Vacuum state $|0\\rangle$ is NOT the zero vector! $\\langle 0|0\\rangle = 1$, $a|0\\rangle = 0$, $E_0 = \\frac{1}{2}\\hbar\\nu > 0$, and $\\langle 0|E^2|0\\rangle = |\\mathscr{E}|^2 > 0$.",
        "In any Fock state $|n\\rangle$, $\\langle n|a^m|n\\rangle = 0$ and $\\langle n|(a^\\dagger)^m|n\\rangle = 0$ for any $m \\ge 1$, because $a^m|n\\rangle \\propto |n-m\\rangle \\perp |n\\rangle$.",
        "The quadrature uncertainty product in $|n\\rangle$ is $\\Delta a_1 \\Delta a_2 = \\frac{1}{4}(2n+1)$, which attains the Heisenberg minimum $\\frac{1}{4}$ ONLY for the vacuum state $|0\\rangle$ (for $n \\ge 1$, Fock states are NOT minimum-uncertainty states).",
        "A single-photon Fock state $|1\\rangle$ has $g^{(2)}(0) = 0$ and Mandel $Q = -1$ (maximally sub-Poissonian, purely nonclassical).",
      ],
      citation: { book: "SZ", chapter: 1, section: "1.2", page: "9–13" },
      alsoIn: [
        { book: "GK", chapter: 2, section: "2.2–2.3", page: "15–18" },
        { book: "Meystre", chapter: 2, section: "2.1–2.2", page: "29–37" },
      ],
      equations: [
        {
          id: "eq-1-2-10",
          title: "Fock Eigenvalues, Ladder Relations & Completeness",
          tex: "E_n = \\left( n + \\frac{1}{2} \\right) \\hbar \\nu, \\qquad a|n\\rangle = \\sqrt{n}|n-1\\rangle, \\qquad a^\\dagger|n\\rangle = \\sqrt{n+1}|n+1\\rangle, \\qquad |n\\rangle = \\frac{(a^\\dagger)^n}{\\sqrt{n!}}|0\\rangle",
          explanation:
            "Any single-mode pure quantum state of light can be expanded in the complete orthonormal Fock basis as $|\\psi\\rangle = \\sum_{n=0}^\\infty c_n |n\\rangle$ with $\\sum_n |c_n|^2 = 1$ (Eqs. 1.2.17–1.2.18).",
          symbolBreakdown: [
            "$E_0 = \\frac{1}{2}\\hbar\\nu$: zero-point energy of a single mode (Eq. 1.2.9).",
            "$\\sum_{n=0}^\\infty |n\\rangle\\langle n| = 1$ and $\\langle m|n\\rangle = \\delta_{mn}$: completeness and orthonormality.",
          ],
          citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.9)–(1.2.18)", page: "9–11" },
          alsoIn: [{ book: "GK", chapter: 2, section: "2.1", equation: "(2.25)–(2.33)", page: "13–14" }],
        },
        {
          id: "eq-1-2-21",
          title: "Mean Field, Mean-Squared Field & Quadrature Fluctuations in |n⟩",
          tex: "\\langle n | E | n \\rangle = 0, \\qquad \\langle n | E^2 | n \\rangle = 2|\\mathscr{E}|^2 \\left( n + \\frac{1}{2} \\right), \\qquad \\Delta a_1 = \\Delta a_2 = \\frac{1}{2}\\sqrt{2n + 1}",
          explanation:
            "For the running-wave operator $E(\\mathbf{r},t) = \\mathscr{E} a e^{-i\\nu t + i\\mathbf{k}\\cdot\\mathbf{r}} + \\text{H.c.}$ (Eq. 1.2.19), the variance $(\\Delta E)^2 = \\langle E^2\\rangle - \\langle E\\rangle^2 = 2|\\mathscr{E}|^2(n + \\frac{1}{2})$ grows linearly with $n$ and stays equal to $|\\mathscr{E}|^2$ at $n = 0$.",
          symbolBreakdown: [
            "$a_1 = \\frac{1}{2}(a + a^\\dagger)$, $a_2 = \\frac{1}{2i}(a - a^\\dagger)$: Hermitian cosine/sine quadratures with $[a_1, a_2] = i/2$ (p. 12).",
            "In a 1D standing-wave cavity (Eq. 1.1.15), $\\langle n|E_x^2(z,t)|n\\rangle = \\mathscr{E}_j^2 (2n+1)\\sin^2(k_j z)$, vanishing at the mirrors $z = 0, L$.",
          ],
          citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.19)–(1.2.21)", page: "11–12" },
          alsoIn: [{ book: "GK", chapter: 2, section: "2.2–2.3", equation: "(2.47), (2.59)", page: "16–18" }],
        },
      ],
    },
    {
      id: "ch01-sec3",
      title: "1.3 The Lamb Shift (Welton's Vacuum-Fluctuation Picture)",
      body:
        "According to Dirac's relativistic quantum theory of the hydrogen atom, the $2S_{1/2}$ and $2P_{1/2}$ levels should be strictly degenerate. In 1947, Lamb and Retherford used microwave spectroscopy to discover that $2S_{1/2}$ lies **higher** in energy than $2P_{1/2}$ by $\\approx 1057\\text{ MHz}$—a direct triumph of field quantization and the birth of modern QED.",
      deepDive: [
        "Following Welton's physical picture (S&Z Sec. 1.3; G&K Sec. 2.6), the fluctuating vacuum electric fields continuously shake the bound atomic electron around its unperturbed position $\\mathbf{r} \\to \\mathbf{r} + \\delta\\mathbf{r}$. Because the Coulomb potential $V(r) = -e^2/(4\\pi\\epsilon_0 r)$ is infinitely sharp at $r = 0$, smearing the electron's position weakens its average attraction to the nucleus right at the origin—raising the energy of orbitals that spend time at $r = 0$.",
        "Because $\\nabla^2(1/r) = -4\\pi\\delta(\\mathbf{r})$, the first-order smeared potential shift is proportional to $|\\psi(0)|^2$. Only $S$-states ($\\ell = 0$) have nonzero wave function at the nucleus ($|\\psi_{nS}(0)|^2 = 1/(\\pi n^3 a_0^3)$), whereas $P$-states ($\\ell = 1$) vanish at $r = 0$. This immediately explains both the **sign** (upward shift of $2S_{1/2}$) and the **selectivity** ($2P_{1/2}$ unshifted) of the Lamb shift!",
      ],
      keyTakeaways: [
        "Physical origin: vacuum electric field fluctuations smear the electron's position $\\delta\\mathbf{r}$, softening the $1/r$ Coulomb spike at the nucleus.",
        "Why $2S_{1/2}$ shifts UP while $2P_{1/2}$ stays put: $\\langle \\Delta V \\rangle \\propto \\langle \\nabla^2(-1/r)\\rangle \\propto |\\psi(0)|^2$, which is positive for $S$-states and $0$ for $P$-states.",
        "Why the mode integral $\\int dk/k$ is cut off: below $k_{\\min} = \\pi/a_0$ the electron is bound and follows the orbit rather than oscillating freely; above $k_{\\max} = mc/\\hbar$ (Compton wavelength) relativistic/magnetic effects invalidate the nonrelativistic equation of motion.",
        "Because the cutoffs enter only logarithmically ($\\ln(k_{\\max}/k_{\\min})$), even this crude model yields $\\sim 1\\text{ GHz}$, remarkably close to the observed $1057\\text{ MHz}$.",
      ],
      citation: { book: "SZ", chapter: 1, section: "1.3", page: "13–16" },
      alsoIn: [{ book: "GK", chapter: 2, section: "2.6", equation: "(2.160)–(2.170)", page: "30–31" }],
      equations: [
        {
          id: "eq-1-3-3",
          title: "Smeared Coulomb Potential Energy Shift",
          tex: "\\langle \\Delta V \\rangle = \\frac{1}{6} \\langle (\\delta \\mathbf{r})^2 \\rangle_{\\text{vac}} \\left\\langle \\nabla^2 \\left( \\frac{-e^2}{4\\pi\\epsilon_0 r} \\right) \\right\\rangle_{\\text{at}} = \\frac{1}{6} \\langle (\\delta \\mathbf{r})^2 \\rangle_{\\text{vac}} \\frac{e^2}{\\epsilon_0} |\\psi(0)|^2",
          explanation:
            "The factor $\\frac{1}{6}$ is $\\frac{1}{2}$ (from the second-order Taylor term) $\\times \\frac{1}{3}$ (from 3D isotropy: $\\langle(\\delta x)^2\\rangle = \\langle(\\delta y)^2\\rangle = \\langle(\\delta z)^2\\rangle = \\frac{1}{3}\\langle(\\delta\\mathbf{r})^2\\rangle$).",
          symbolBreakdown: [
            "$\\langle (\\delta\\mathbf{r})^2 \\rangle_{\\text{vac}}$: mean-squared vacuum-induced electron displacement.",
            "$|\\psi_{2S}(0)|^2 = \\frac{1}{8\\pi a_0^3}$ where $a_0 = 4\\pi\\epsilon_0\\hbar^2/(m e^2)$ is the Bohr radius (Eq. 1.3.6, p. 15).",
          ],
          citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.3)–(1.3.6)", page: "14–15" },
          alsoIn: [{ book: "GK", chapter: 2, section: "2.6", equation: "(2.161)–(2.164)", page: "30–31" }],
        },
        {
          id: "eq-1-3-14",
          title: "Welton's Analytical Estimate for the 2S Lamb Shift",
          tex: "\\langle \\Delta V \\rangle_{2S} = \\frac{4}{3} \\left(\\frac{e^2}{4\\pi\\epsilon_0}\\right) \\left(\\frac{e^2}{4\\pi\\epsilon_0 \\hbar c}\\right) \\left( \\frac{\\hbar}{mc} \\right)^2 \\frac{1}{8\\pi a_0^3} \\ln\\left( \\frac{4\\epsilon_0 \\hbar c}{e^2} \\right) \\approx 1\\text{ GHz}",
          explanation:
            "Expresses the shift cleanly in terms of the fine-structure constant $\\alpha = e^2/(4\\pi\\epsilon_0\\hbar c) \\approx 1/137$, the reduced Compton wavelength $\\hbar/(mc)$, and the Bohr radius $a_0$. Note $\\langle\\Delta V\\rangle \\propto \\alpha^5 m c^2$.",
          symbolBreakdown: [
            "$\\frac{4\\epsilon_0\\hbar c}{e^2} = \\frac{k_{\\max}}{k_{\\min}} = \\frac{mc/\\hbar}{\\pi/a_0} = \\frac{1}{\\pi\\alpha} \\approx 43.6$: dimensionless cutoff ratio.",
            "Observed $2S_{1/2} - 2P_{1/2}$ splitting is $1057\\text{ MHz}$ (p. 13); exact QED also includes vacuum polarization ($-27\\text{ MHz}$).",
          ],
          citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.13)–(1.3.14)", page: "16" },
        },
      ],
    },
    {
      id: "ch01-sec4",
      title: "1.4 The Casimir Force (Macroscopic Zero-Point Energy)",
      body:
        "Even in complete vacuum with **no atoms or real photons**, tailoring the electromagnetic boundary conditions produces a measurable mechanical force! Placing two parallel, uncharged, perfectly conducting plates of area $L^2$ separated by distance $d \\ll L$ restricts the allowed perpendicular wave vectors inside the cavity to discrete values $k_z = n\\pi/d$ ($n = 0, 1, 2, \\dots$), whereas modes outside the plates form a continuum.",
      deepDive: [
        "Both the inside zero-point energy $E(d)$ and the free-space zero-point energy $E_0 = E(\\infty)$ are individually infinite. However, as Meystre (Sec. 7.5, p. 221) emphasizes: 'it is not because a quantity is infinite that you can simply set it as equal to zero!' Real metal plates become transparent above their plasma frequency, so introducing a smooth high-momentum cutoff $f(k)$ (where $f(k)=1$ for $k \\ll k_{\\max}$ and $f(k) \\to 0$ for $k > k_{\\max}$) makes both sums finite—and when we take the difference $\\Delta E = [E(d) - E_0]/L^2$ via the Euler–Maclaurin formula, $k_{\\max}$ cancels out completely!",
        "Physically, why is the force **attractive**? Two equivalent viewpoints: (1) Energetic: increasing $d$ lets the cavity support more vacuum modes, raising the zero-point energy, so the system lowers its energy by pulling the plates together; (2) Radiation pressure (Meystre Fig. 7.13, p. 222): outside continuum vacuum modes push inward on the plates harder than the restricted discrete modes inside push outward.",
      ],
      keyTakeaways: [
        "Purely quantum & relativistic: $P(d) = -\\frac{\\pi^2\\hbar c}{240 d^4}$ vanishes as $\\hbar \\to 0$ and contains NO electron charge $e$ (for ideal conductors).",
        "Mode counting subtlety: for $k_z = 0$ ($n = 0$), only ONE polarization (TM) satisfies conducting boundary conditions, whereas for every $n \\ge 1$ there are TWO polarizations (TE and TM). That's why the $n = 0$ term carries weight $\\frac{1}{2}F(0)$—which is the exact form needed for Euler–Maclaurin!",
        "Order of magnitude: at $d = 1\\,\\mu\\text{m}$, $|P| = 1.30 \\times 10^{-3}\\text{ N/m}^2$ ($1.30\\text{ mPa}$); at $d = 100\\text{ nm}$, $|P| = 13\\text{ Pa}$ ($10^4\\times$ larger!).",
      ],
      citation: { book: "Meystre", chapter: 7, section: "7.5", page: "221–224" },
      alsoIn: [
        { book: "GK", chapter: 2, section: "2.6", equation: "(2.171)–(2.182)", page: "31–33" },
        { book: "SZ", chapter: 1, page: "1" },
      ],
      equations: [
        {
          id: "eq-casimir-diff",
          title: "Regularized Zero-Point Energy Difference per Unit Area",
          tex: "\\Delta E = \\frac{E(d) - E_0}{L^2} = \\hbar c \\frac{\\pi^2}{4 d^3} \\left[ \\frac{1}{2} F(0) + \\sum_{n=1}^{\\infty} F(n) - \\int_0^{\\infty} dn\\, F(n) \\right], \\qquad F(n) \\equiv \\int_{n^2}^{\\infty} dv\\, \\sqrt{v}\\, f\\!\\left(\\frac{\\pi\\sqrt{v}}{d}\\right)",
          explanation:
            "Converting transverse wave vectors $\\mathbf{k}_\\perp$ to polar coordinates and substituting $u = d^2 k^2 / \\pi^2$ and $v = u + n^2$ isolates the discrete-minus-continuous mismatch into the exact Euler–Maclaurin form.",
          symbolBreakdown: [
            "$\\frac{1}{2}F(0)$: half weight because the $n = 0$ ($k_z = 0$) mode supports only 1 polarization instead of 2.",
            "$f(k)$: physical cutoff function ($f(0) = 1$, $f(\\infty) = 0$) representing metal transparency above the plasma frequency.",
          ],
          citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.128)–(7.131)", page: "223" },
          alsoIn: [{ book: "GK", chapter: 2, section: "2.6", equation: "(2.178)–(2.179)", page: "33" }],
        },
        {
          id: "eq-casimir-final",
          title: "Casimir Energy per Area & Attractive Pressure",
          tex: "\\Delta E(d) = -\\frac{\\pi^2 \\hbar c}{720\\, d^3}, \\qquad P(d) = \\frac{F(d)}{A} = -\\frac{\\partial \\Delta E}{\\partial d} = -\\frac{\\pi^2 \\hbar c}{240\\, d^4}",
          explanation:
            "Applying Euler–Maclaurin with Bernoulli numbers $B_2 = 1/6$ and $B_4 = -1/30$ gives $F'(0) = 0$ and $F'''(0) = -4$, completely independent of $k_{\\max}$. Differentiating with respect to $d$ yields the famous $d^{-4}$ attractive Casimir pressure.",
          symbolBreakdown: [
            "Negative sign: force is attractive (pulls plates toward $d = 0$).",
            "$720 = 4 \\times 180$, coming from $\\frac{\\pi^2}{4 d^3} \\times \\left(-\\frac{1}{4!} B_4 F'''(0)\\right) = \\frac{\\pi^2}{4 d^3}\\left(-\\frac{1}{24}\\cdot\\frac{-1}{30}\\cdot(-4)\\right) = -\\frac{\\pi^2}{720 d^3}$.",
          ],
          citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.133)–(7.134)", page: "223" },
          alsoIn: [{ book: "GK", chapter: 2, section: "2.6", equation: "(2.181)–(2.182)", page: "33" }],
        },
      ],
    },
  ],
  derivations: [
    {
      id: "deriv-ch01-quantization",
      title: "1D Cavity Field Quantization (Every Step Explicit)",
      subtitle:
        "Complete line-by-line derivation from source-free Maxwell equations to $\\mathscr{H} = \\hbar\\sum_j \\nu_j(a_j^\\dagger a_j + \\frac{1}{2})$ and $E_x(z,t)$.",
      citation: { book: "SZ", chapter: 1, section: "1.1.1–1.1.2", page: "2–5" },
      alsoIn: [{ book: "GK", chapter: 2, section: "2.1", page: "10–13" }],
      steps: [
        {
          title: "Start from source-free Maxwell equations in vacuum",
          explanation:
            "In a region free of charges and currents ($\\rho = 0, \\mathbf{J} = 0$) with constitutive relations $\\mathbf{B} = \\mu_0\\mathbf{H}$, $\\mathbf{D} = \\epsilon_0\\mathbf{E}$, and $\\mu_0\\epsilon_0 = c^{-2}$, Maxwell's curl equations couple $\\mathbf{E}$ and $\\mathbf{H}$.",
          tex: "\\nabla \\times \\mathbf{H} = \\epsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t}, \\qquad \\nabla \\times \\mathbf{E} = -\\mu_0 \\frac{\\partial \\mathbf{H}}{\\partial t}, \\qquad \\nabla \\cdot \\mathbf{E} = 0, \\qquad \\nabla \\cdot \\mathbf{H} = 0",
          mathNote:
            "Taking $\\nabla \\times$ of Faraday's law and using $\\nabla\\times(\\nabla\\times\\mathbf{E}) = \\nabla(\\nabla\\cdot\\mathbf{E}) - \\nabla^2\\mathbf{E}$ gives the wave equation $\\nabla^2\\mathbf{E} - \\frac{1}{c^2}\\frac{\\partial^2\\mathbf{E}}{\\partial t^2} = 0$.",
          citation: { book: "SZ", chapter: 1, section: "1.1", equation: "(1.1.1)–(1.1.4)", page: "2–3" },
        },
        {
          title: "Expand E_x(z,t) in 1D cavity standing-wave modes",
          explanation:
            "Consider a linearly $x$-polarized electric field between two perfectly conducting mirrors at $z = 0$ and $z = L$ (cavity volume $V = LA$). Tangential $E_x$ must vanish at both walls, selecting $\\sin(k_j z)$ with $k_j = j\\pi/L$ and $\\nu_j = c k_j = j\\pi c / L$.",
          tex: "E_x(z,t) = \\sum_{j=1}^{\\infty} A_j q_j(t) \\sin(k_j z), \\qquad A_j \\equiv \\left( \\frac{2\\nu_j^2 m_j}{V\\epsilon_0} \\right)^{1/2}",
          mathNote:
            "Here $q_j(t)$ has units of length and $m_j$ is an arbitrary constant with units of mass introduced solely to make the harmonic-oscillator analogy manifest (we will verify $m_j$ cancels out completely in Step 7).",
          citation: { book: "SZ", chapter: 1, section: "1.1.1", equation: "(1.1.5)–(1.1.6)", page: "3" },
        },
        {
          title: "Integrate Maxwell's equation to obtain H_y(z,t)",
          explanation:
            "For $\\mathbf{E} = E_x(z,t)\\hat{\\mathbf{x}}$ and $\\mathbf{H} = H_y(z,t)\\hat{\\mathbf{y}}$, the $x$-component of $\\nabla \\times \\mathbf{H} = \\epsilon_0 \\partial\\mathbf{E}/\\partial t$ is $-\\frac{\\partial H_y}{\\partial z} = \\epsilon_0 \\frac{\\partial E_x}{\\partial t}$.",
          tex: "-\\frac{\\partial H_y}{\\partial z} = \\epsilon_0 \\sum_j A_j \\dot{q}_j(t) \\sin(k_j z) \\implies H_y(z,t) = \\sum_j A_j \\left( \\frac{\\epsilon_0 \\dot{q}_j(t)}{k_j} \\right) \\cos(k_j z)",
          mathNote:
            "We used $\\int \\sin(k_j z)\\,dz = -\\frac{1}{k_j}\\cos(k_j z)$, which cancels the minus sign on $-\\partial H_y/\\partial z$. Notice $H_y$ automatically has antinodes at the mirrors where $E_x$ has nodes.",
          citation: { book: "SZ", chapter: 1, section: "1.1.1", equation: "(1.1.7)", page: "4" },
        },
        {
          title: "Substitute E_x and H_y into the classical field energy integral",
          explanation:
            "Compute the total electromagnetic energy $\\mathscr{H} = \\frac{1}{2}\\int_V d\\tau\\,(\\epsilon_0 E_x^2 + \\mu_0 H_y^2)$ where $\\int_V d\\tau = A\\int_0^L dz$.",
          tex: "\\mathscr{H} = \\frac{A}{2} \\sum_{j,j'} A_j A_{j'} \\left[ \\epsilon_0 q_j q_{j'} \\int_0^L \\sin(k_j z)\\sin(k_{j'} z)\\,dz + \\frac{\\mu_0 \\epsilon_0^2 \\dot{q}_j \\dot{q}_{j'}}{k_j k_{j'}} \\int_0^L \\cos(k_j z)\\cos(k_{j'} z)\\,dz \\right]",
          mathNote:
            "Use the exact mode-orthogonality integrals on $[0, L]$ for $j, j' \\ge 1$: $\\int_0^L \\sin(k_j z)\\sin(k_{j'} z)\\,dz = \\int_0^L \\cos(k_j z)\\cos(k_{j'} z)\\,dz = \\frac{L}{2}\\delta_{jj'}$. Also $A\\cdot L = V$.",
          citation: { book: "SZ", chapter: 1, section: "1.1.1", equation: "(1.1.8)", page: "4" },
        },
        {
          title: "Simplify the coefficients to obtain independent harmonic oscillators",
          explanation:
            "Plug in $\\delta_{jj'}$, $A_j^2 = \\frac{2\\nu_j^2 m_j}{V\\epsilon_0}$, and $\\mu_0\\epsilon_0 = c^{-2}$ together with $k_j^2 = \\nu_j^2/c^2$.",
          tex: "\\mathscr{H} = \\frac{1}{2}\\sum_j \\left[ \\frac{V}{2}\\epsilon_0 \\left(\\frac{2\\nu_j^2 m_j}{V\\epsilon_0}\\right) q_j^2 + \\frac{V}{2}\\frac{\\epsilon_0}{c^2 (\\nu_j^2/c^2)}\\left(\\frac{2\\nu_j^2 m_j}{V\\epsilon_0}\\right) \\dot{q}_j^2 \\right] = \\frac{1}{2}\\sum_j \\left( m_j \\nu_j^2 q_j^2 + \\frac{p_j^2}{m_j} \\right)",
          mathNote:
            "In the second term, $V$, $\\epsilon_0$, $c^2$, $\\nu_j^2$, and $2$ all cancel cleanly, leaving $\\frac{1}{2}m_j \\dot{q}_j^2 = \\frac{p_j^2}{2 m_j}$ with canonical momentum $p_j \\equiv m_j \\dot{q}_j$.",
          citation: { book: "SZ", chapter: 1, section: "1.1.1", equation: "(1.1.9)", page: "4" },
        },
        {
          title: "Canonical quantization & transformation to a_j, a_j†",
          explanation:
            "Promote $q_j, p_j$ to Hermitian operators satisfying $[q_j, p_{j'}] = i\\hbar\\delta_{jj'}$ and $[q_j, q_{j'}] = [p_j, p_{j'}] = 0$. Define the Heisenberg-picture ladder operators (factoring out $e^{\\mp i\\nu_j t}$):",
          tex: "a_j e^{-i\\nu_j t} = \\frac{1}{\\sqrt{2 m_j \\hbar \\nu_j}}(m_j \\nu_j q_j + i p_j), \\qquad a_j^\\dagger e^{i\\nu_j t} = \\frac{1}{\\sqrt{2 m_j \\hbar \\nu_j}}(m_j \\nu_j q_j - i p_j)",
          mathNote:
            "Check the commutator explicitly: $[a_j, a_{j'}^\\dagger] = \\frac{1}{2\\sqrt{m_j m_{j'}\\hbar^2\\nu_j\\nu_{j'}}}\\big(-i m_j\\nu_j[q_j, p_{j'}] + i m_{j'}\\nu_{j'}[p_j, q_{j'}]\\big) = \\frac{1}{2 m_j\\hbar\\nu_j}(m_j\\nu_j\\hbar + m_j\\nu_j\\hbar)\\delta_{jj'} = \\delta_{jj'}$.",
          citation: { book: "SZ", chapter: 1, section: "1.1.2", equation: "(1.1.10)–(1.1.13)", page: "4–5" },
        },
        {
          title: "Invert for q_j and p_j and substitute back into ℋ and E_x",
          explanation:
            "Add and subtract the two definitions in Step 6 to express $q_j$ and $p_j$ in terms of $a_j, a_j^\\dagger$:",
          tex: "q_j = \\sqrt{\\frac{\\hbar}{2 m_j \\nu_j}}\\left(a_j e^{-i\\nu_j t} + a_j^\\dagger e^{i\\nu_j t}\\right), \\qquad p_j = -i\\sqrt{\\frac{m_j \\hbar \\nu_j}{2}}\\left(a_j e^{-i\\nu_j t} - a_j^\\dagger e^{i\\nu_j t}\\right)",
          mathNote:
            "Now compute $a_j^\\dagger a_j = \\frac{1}{2m_j\\hbar\\nu_j}(m_j^2\\nu_j^2 q_j^2 + p_j^2 + i m_j\\nu_j[q_j, p_j]) = \\frac{1}{\\hbar\\nu_j}\\mathscr{H}_j - \\frac{1}{2}$, where $i[q_j, p_j] = i(i\\hbar) = -\\hbar$ produces the $-\\frac{1}{2}$!",
          citation: { book: "SZ", chapter: 1, section: "1.1.2", equation: "(1.1.11)–(1.1.12)", page: "5" },
        },
        {
          title: "Final quantized Hamiltonian and electric field (m_j cancels!)",
          explanation:
            "Rearranging Step 7 gives $\\mathscr{H}_j = \\hbar\\nu_j(a_j^\\dagger a_j + \\frac{1}{2})$. Plugging $q_j$ into $E_x = \\sum_j A_j q_j \\sin(k_j z)$ multiplies $A_j\\sqrt{\\frac{\\hbar}{2 m_j \\nu_j}} = \\sqrt{\\frac{2\\nu_j^2 m_j}{V\\epsilon_0}\\cdot\\frac{\\hbar}{2 m_j\\nu_j}} = \\sqrt{\\frac{\\hbar\\nu_j}{\\epsilon_0 V}} \\equiv \\mathscr{E}_j$.",
          tex: "\\mathscr{H} = \\hbar \\sum_j \\nu_j \\left( a_j^\\dagger a_j + \\frac{1}{2} \\right), \\qquad E_x(z,t) = \\sum_j \\mathscr{E}_j \\left( a_j e^{-i\\nu_j t} + a_j^\\dagger e^{i\\nu_j t} \\right) \\sin(k_j z), \\qquad \\mathscr{E}_j = \\left(\\frac{\\hbar\\nu_j}{\\epsilon_0 V}\\right)^{1/2}",
          mathNote:
            "Both $m_j$ and the factor of $2$ cancel identically—confirming that $m_j$ was purely a bookkeeping device and never enters any physical observable.",
          citation: { book: "SZ", chapter: 1, section: "1.1.2", equation: "(1.1.12), (1.1.15), (1.1.17)", page: "5" },
        },
      ],
    },
    {
      id: "deriv-ch01-fock-fluctuations",
      title: "Fock Ladder Algebra, Normalization & Vacuum Fluctuations",
      subtitle:
        "Derive $E_n = (n + \\frac{1}{2})\\hbar\\nu$, $a|n\\rangle = \\sqrt{n}|n-1\\rangle$, $a^\\dagger|n\\rangle = \\sqrt{n+1}|n+1\\rangle$, $\\langle n|E|n\\rangle = 0$, and $\\langle n|E^2|n\\rangle = 2|\\mathscr{E}|^2(n + \\frac{1}{2})$ without skipping a step.",
      citation: { book: "SZ", chapter: 1, section: "1.2", page: "9–11" },
      alsoIn: [{ book: "GK", chapter: 2, section: "2.1–2.2", page: "12–16" }],
      steps: [
        {
          title: "Compute the commutator [ℋ, a] explicitly",
          explanation:
            "For a single mode $\\mathscr{H} = \\hbar\\nu(a^\\dagger a + \\frac{1}{2})$, apply the product identity $[AB, C] = A[B,C] + [A,C]B$ to $[a^\\dagger a, a]$.",
          tex: "[\\mathscr{H}, a] = \\hbar\\nu [a^\\dagger a, a] = \\hbar\\nu \\left( a^\\dagger [a, a] + [a^\\dagger, a] a \\right) = \\hbar\\nu(0 - a) = -\\hbar\\nu a",
          mathNote:
            "Since $[a, a^\\dagger] = 1$, reversing the order gives $[a^\\dagger, a] = -1$. Therefore $\\mathscr{H}a = a\\mathscr{H} - \\hbar\\nu a$.",
          citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.1)–(1.2.2)", page: "9" },
        },
        {
          title: "Show that a lowers the energy eigenvalue by ħν",
          explanation:
            "Act with $\\mathscr{H}a = a\\mathscr{H} - \\hbar\\nu a$ on an energy eigenstate $|n\\rangle$ obeying $\\mathscr{H}|n\\rangle = E_n|n\\rangle$:",
          tex: "\\mathscr{H}(a|n\\rangle) = (a\\mathscr{H} - \\hbar\\nu a)|n\\rangle = (E_n - \\hbar\\nu)(a|n\\rangle) \\implies a|n\\rangle = \\alpha_n |n - 1\\rangle",
          mathNote:
            "Thus $a|n\\rangle$ is proportional to a normalized eigenstate $|n-1\\rangle$ with reduced energy $E_{n-1} = E_n - \\hbar\\nu$, where $\\alpha_n$ is a normalization constant to be determined.",
          citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.2)–(1.2.4)", page: "9" },
        },
        {
          title: "Terminate the ladder at |0⟩ to find E_0 and E_n",
          explanation:
            "Because $\\mathscr{H} = \\hbar\\nu(a^\\dagger a + \\frac{1}{2})$ is positive definite ($\\langle\\psi|a^\\dagger a|\\psi\\rangle = \\|a|\\psi\\rangle\\|^2 \\ge 0$), energies cannot decrease indefinitely. There must exist a lowest state $|0\\rangle$ annihilated by $a$:",
          tex: "a|0\\rangle = 0 \\implies \\mathscr{H}|0\\rangle = \\hbar\\nu\\left(a^\\dagger a + \\frac{1}{2}\\right)|0\\rangle = \\frac{1}{2}\\hbar\\nu|0\\rangle \\implies E_0 = \\frac{1}{2}\\hbar\\nu",
          mathNote:
            "Stepping up $n$ times in increments of $\\hbar\\nu$ yields $E_n = (n + \\frac{1}{2})\\hbar\\nu$, which implies $a^\\dagger a|n\\rangle = n|n\\rangle$ (Eq. 1.2.11).",
          citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.7)–(1.2.11)", page: "9–10" },
        },
        {
          title: "Determine the exact normalization α_n for a|n⟩ and a†|n⟩",
          explanation:
            "Take the inner product of $a|n\\rangle = \\alpha_n |n-1\\rangle$ with its Hermitian conjugate $\\langle n|a^\\dagger = \\alpha_n^* \\langle n-1|$:",
          tex: "|\\alpha_n|^2 \\langle n-1|n-1\\rangle = \\langle n|a^\\dagger a|n\\rangle = n\\langle n|n\\rangle = n \\implies \\alpha_n = \\sqrt{n} \\quad (\\text{choosing zero phase})",
          mathNote:
            "For $a^\\dagger|n\\rangle = \\beta_n |n+1\\rangle$, take the norm using $a a^\\dagger = a^\\dagger a + 1$: $|\\beta_n|^2 = \\langle n|a a^\\dagger|n\\rangle = \\langle n|(a^\\dagger a + 1)|n\\rangle = n + 1 \\implies \\beta_n = \\sqrt{n+1}$.",
          citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.13)–(1.2.15)", page: "10" },
        },
        {
          title: "Build |n⟩ from the vacuum |0⟩ by induction",
          explanation:
            "Applying $a^\\dagger|m\\rangle = \\sqrt{m+1}|m+1\\rangle$ repeatedly starting from $|0\\rangle$:",
          tex: "|1\\rangle = a^\\dagger|0\\rangle, \\quad |2\\rangle = \\frac{a^\\dagger}{\\sqrt{2}}|1\\rangle = \\frac{(a^\\dagger)^2}{\\sqrt{2!}}|0\\rangle, \\quad \\dots \\quad |n\\rangle = \\frac{(a^\\dagger)^n}{\\sqrt{n!}}|0\\rangle",
          citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.16)", page: "10" },
        },
        {
          title: "Compute ⟨n|E|n⟩ for a single running-wave mode",
          explanation:
            "Write $E(\\mathbf{r},t) = \\mathscr{E} a e^{-i\\theta} + \\mathscr{E}^* a^\\dagger e^{i\\theta}$ where $\\theta = \\nu t - \\mathbf{k}\\cdot\\mathbf{r}$ (Eq. 1.2.19). Take its expectation value in $|n\\rangle$:",
          tex: "\\langle n | E | n \\rangle = \\mathscr{E} e^{-i\\theta} \\sqrt{n}\\underbrace{\\langle n | n - 1 \\rangle}_{0} + \\mathscr{E}^* e^{i\\theta} \\sqrt{n+1}\\underbrace{\\langle n | n + 1 \\rangle}_{0} = 0",
          mathNote:
            "Orthogonality of distinct Fock states ($\\langle m|n\\rangle = \\delta_{mn}$) kills both linear terms identically.",
          citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.19)–(1.2.20)", page: "11" },
        },
        {
          title: "Expand E² explicitly to obtain vacuum & n-photon fluctuations",
          explanation:
            "Square $E = \\mathscr{E} a e^{-i\\theta} + \\mathscr{E}^* a^\\dagger e^{i\\theta}$ carefully preserving operator order ($a$ and $a^\\dagger$ do NOT commute!):",
          tex: "E^2 = \\mathscr{E}^2 e^{-2i\\theta} a^2 + (\\mathscr{E}^*)^2 e^{2i\\theta} (a^\\dagger)^2 + |\\mathscr{E}|^2 (a a^\\dagger + a^\\dagger a)",
          mathNote:
            "In $|n\\rangle$, $\\langle n|a^2|n\\rangle \\propto \\langle n|n-2\\rangle = 0$ and $\\langle n|(a^\\dagger)^2|n\\rangle \\propto \\langle n|n+2\\rangle = 0$. Substituting $a a^\\dagger = a^\\dagger a + 1$ gives $\\langle n|E^2|n\\rangle = |\\mathscr{E}|^2 \\langle n|2 a^\\dagger a + 1|n\\rangle = 2|\\mathscr{E}|^2(n + \\frac{1}{2})$!",
          citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.21)", page: "11" },
        },
      ],
    },
    {
      id: "deriv-ch01-lamb",
      title: "Welton's Heuristic Lamb Shift Derivation (Every Step Explicit)",
      subtitle:
        "From 3D Taylor expansion of the smeared Coulomb potential to $\\langle\\Delta V\\rangle_{2S} \\approx 1\\text{ GHz}$.",
      citation: { book: "SZ", chapter: 1, section: "1.3", page: "14–16" },
      alsoIn: [{ book: "GK", chapter: 2, section: "2.6", page: "30–31" }],
      steps: [
        {
          title: "Taylor-expand V(r + δr) to second order in 3D",
          explanation:
            "Vacuum electric fields displace the bound electron by a tiny fluctuating vector $\\delta\\mathbf{r} = (\\delta x, \\delta y, \\delta z)$ around its unperturbed position $\\mathbf{r}$:",
          tex: "\\Delta V = V(\\mathbf{r} + \\delta\\mathbf{r}) - V(\\mathbf{r}) = \\sum_{i=x,y,z} \\delta r_i \\frac{\\partial V}{\\partial r_i} + \\frac{1}{2}\\sum_{i,j=x,y,z} \\delta r_i \\delta r_j \\frac{\\partial^2 V}{\\partial r_i \\partial r_j} + \\dots",
          citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.1)", page: "14" },
        },
        {
          title: "Apply 3D isotropy of vacuum fluctuations",
          explanation:
            "Because the electromagnetic vacuum has no preferred direction, first moments and off-diagonal cross-correlations vanish, while all three Cartesian variances are equal:",
          tex: "\\langle \\delta r_i \\rangle_{\\text{vac}} = 0, \\qquad \\langle \\delta r_i \\delta r_j \\rangle_{\\text{vac}} = \\frac{1}{3}\\langle(\\delta\\mathbf{r})^2\\rangle_{\\text{vac}} \\delta_{ij} \\implies \\langle \\Delta V \\rangle_{\\text{vac}} = \\frac{1}{6}\\langle(\\delta\\mathbf{r})^2\\rangle_{\\text{vac}} \\nabla^2 V(\\mathbf{r})",
          mathNote:
            "Summing $\\delta_{ij} \\frac{\\partial^2 V}{\\partial r_i \\partial r_j} = \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} = \\nabla^2 V$, and $\\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6}$.",
          citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.2)–(1.3.3)", page: "14" },
        },
        {
          title: "Take the atomic expectation value using Poisson's identity",
          explanation:
            "For the hydrogen Coulomb potential $V(r) = -\\frac{e^2}{4\\pi\\epsilon_0 r}$, substitute the fundamental identity $\\nabla^2(1/r) = -4\\pi\\delta(\\mathbf{r})$:",
          tex: "\\left\\langle \\nabla^2\\left(\\frac{-e^2}{4\\pi\\epsilon_0 r}\\right) \\right\\rangle_{2S} = \\frac{-e^2}{4\\pi\\epsilon_0} \\int d^3r\\, |\\psi_{2S}(\\mathbf{r})|^2 \\big(-4\\pi\\delta(\\mathbf{r})\\big) = \\frac{e^2}{\\epsilon_0} |\\psi_{2S}(0)|^2 = \\frac{e^2}{8\\pi\\epsilon_0 a_0^3}",
          mathNote:
            "We used $\\psi_{2S}(0) = (8\\pi a_0^3)^{-1/2}$ (Eq. 1.3.6). For any $P$-state, $\\psi_{nP}(0) = 0$, so the shift vanishes identically.",
          citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.4)–(1.3.6)", page: "14–15" },
        },
        {
          title: "Solve the forced electron motion for a single high-frequency mode",
          explanation:
            "For vacuum modes oscillating faster than the Bohr orbit ($\\nu > \\pi c/a_0$), the electron responds approximately as a free charge driven by $E_{\\mathbf{k}}$:",
          tex: "m\\frac{d^2 (\\delta r)_{\\mathbf{k}}}{dt^2} = -e E_{\\mathbf{k}} \\xrightarrow{\\delta r(t) \\propto e^{-i\\nu t}} -m\\nu^2 (\\delta r)_{\\mathbf{k}} = -e E_{\\mathbf{k}} \\implies (\\delta r)_{\\mathbf{k}} = \\frac{e}{m\\nu^2} E_{\\mathbf{k}} = \\frac{e}{m c^2 k^2} E_{\\mathbf{k}}",
          mathNote:
            "Using $\\nu = ck$ replaces $\\nu^2$ by $c^2 k^2$, and the minus signs on both sides cancel.",
          citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.7)–(1.3.9)", page: "15" },
        },
        {
          title: "Sum mean-squared displacements over all vacuum modes",
          explanation:
            "Different modes $\\mathbf{k} \\neq \\mathbf{k}'$ are uncorrelated in the vacuum state, so variances add directly. Using $\\langle 0|E_{\\mathbf{k}}^2|0\\rangle = \\mathscr{E}_{\\mathbf{k}}^2 = \\frac{\\hbar c k}{2\\epsilon_0 V}$ (Eq. 1.1.20):",
          tex: "\\langle(\\delta\\mathbf{r})^2\\rangle_{\\text{vac}} = \\sum_{\\mathbf{k}} \\left(\\frac{e}{m c^2 k^2}\\right)^2 \\langle 0|E_{\\mathbf{k}}^2|0\\rangle = \\sum_{\\mathbf{k}} \\left(\\frac{e}{m c^2 k^2}\\right)^2 \\left(\\frac{\\hbar c k}{2\\epsilon_0 V}\\right)",
          citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.10)–(1.3.11)", page: "15" },
        },
        {
          title: "Convert the mode sum to a 3D spherical k-space integral",
          explanation:
            "Apply $\\sum_{\\mathbf{k}} \\to 2\\frac{V}{(2\\pi)^3}\\int d^3k$ (Eq. 1.1.23) and integrate over solid angle $\\int d\\Omega = 4\\pi$ ($d^3k = 4\\pi k^2\\,dk$):",
          tex: "\\langle(\\delta\\mathbf{r})^2\\rangle_{\\text{vac}} = 2\\frac{V}{8\\pi^3} (4\\pi) \\int dk\\, k^2 \\frac{e^2}{m^2 c^4 k^4} \\frac{\\hbar c k}{2\\epsilon_0 V} = \\frac{1}{2\\epsilon_0 \\pi^2} \\left(\\frac{e^2}{\\hbar c}\\right) \\left(\\frac{\\hbar}{mc}\\right)^2 \\int_{k_{\\min}}^{k_{\\max}} \\frac{dk}{k}",
          mathNote:
            "Check every power carefully: $V/V = 1$; $2\\cdot 4\\pi / (8\\pi^3 \\cdot 2\\epsilon_0) = 1/(2\\epsilon_0\\pi^2)$; $k^2 \\cdot k / k^4 = 1/k$; and $\\frac{e^2 \\hbar c}{m^2 c^4} = \\frac{e^2}{\\hbar c}\\cdot\\frac{\\hbar^2}{m^2 c^2} = (\\frac{e^2}{\\hbar c})(\\frac{\\hbar}{mc})^2$.",
          citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.12)", page: "15" },
        },
        {
          title: "Insert IR/UV cutoffs and combine with Step 3",
          explanation:
            "Integrate $\\int_{k_{\\min}}^{k_{\\max}} \\frac{dk}{k} = \\ln(k_{\\max}/k_{\\min})$ with $k_{\\min} = \\pi/a_0$ and $k_{\\max} = mc/\\hbar$. Since $a_0 = 4\\pi\\epsilon_0\\hbar^2/(me^2)$, the ratio simplifies to $\\frac{mc/\\hbar}{\\pi/a_0} = \\frac{4\\epsilon_0\\hbar c}{e^2}$.",
          tex: "\\langle\\Delta V\\rangle_{2S} = \\frac{1}{6}\\left[\\frac{1}{2\\epsilon_0\\pi^2}\\left(\\frac{e^2}{\\hbar c}\\right)\\left(\\frac{\\hbar}{mc}\\right)^2 \\ln\\left(\\frac{4\\epsilon_0\\hbar c}{e^2}\\right)\\right]\\left(\\frac{e^2}{8\\pi\\epsilon_0 a_0^3}\\right) = \\frac{4}{3}\\frac{e^2}{4\\pi\\epsilon_0}\\frac{e^2}{4\\pi\\epsilon_0\\hbar c}\\left(\\frac{\\hbar}{mc}\\right)^2 \\frac{1}{8\\pi a_0^3}\\ln\\left(\\frac{4\\epsilon_0\\hbar c}{e^2}\\right)",
          mathNote:
            "Check the numerical prefactor: $\\frac{1}{6} \\cdot \\frac{1}{2\\epsilon_0\\pi^2} \\cdot \\frac{1}{\\epsilon_0} = \\frac{1}{12\\pi^2\\epsilon_0^2} = \\frac{4}{3} \\cdot \\frac{1}{(4\\pi\\epsilon_0)^2}$ since $\\frac{4}{3\\cdot 16} = \\frac{1}{12}$. Dividing by $2\\pi\\hbar$ gives $\\sim 1\\text{ GHz}$.",
          citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.13)–(1.3.14)", page: "16" },
        },
      ],
    },
    {
      id: "deriv-ch01-casimir",
      title: "Casimir Force via Euler–Maclaurin Resummation (Every Step Explicit)",
      subtitle:
        "Complete derivation of $\\Delta E = -\\frac{\\pi^2\\hbar c}{720 d^3}$ and $F/A = -\\frac{\\pi^2\\hbar c}{240 d^4}$ following Meystre Sec. 7.5 and Gerry & Knight Sec. 2.6.",
      citation: { book: "Meystre", chapter: 7, section: "7.5", page: "221–223" },
      alsoIn: [{ book: "GK", chapter: 2, section: "2.6", equation: "(2.171)–(2.182)", page: "32–33" }],
      steps: [
        {
          title: "Write the cavity zero-point energy E(d) for L ≫ d",
          explanation:
            "Inside a conducting box of area $L^2$ and plate separation $d \\ll L$, transverse wave vectors $\\mathbf{k}_\\perp = (k_x, k_y)$ form a 2D continuum $\\sum_{\\mathbf{k}_\\perp} \\to \\left(\\frac{L}{2\\pi}\\right)^2 \\iint d^2 k_\\perp$, while $k_z = n\\pi/d$ ($n = 0, 1, 2, \\dots$) is discrete. Each $n \\ge 1$ has 2 polarizations; $n = 0$ has only 1.",
          tex: "E(d) = \\frac{\\hbar c}{2}\\left(\\frac{L}{2\\pi}\\right)^2 \\iint d^2 k_\\perp \\left( |\\mathbf{k}_\\perp| + 2\\sum_{n=1}^{\\infty} \\sqrt{|\\mathbf{k}_\\perp|^2 + \\frac{n^2\\pi^2}{d^2}} \\right)",
          mathNote:
            "Each mode contributes $\\frac{1}{2}\\hbar\\omega = \\frac{1}{2}\\hbar c\\sqrt{k_\\perp^2 + k_z^2}$. Pulling out $2$ for the $n \\ge 1$ polarizations leaves the $n = 0$ term with relative weight $1/2$.",
          citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.124)", page: "221" },
        },
        {
          title: "Write the free-space zero-point energy E₀ for the same volume",
          explanation:
            "As $d \\to \\infty$, the discrete sum over $n$ becomes a continuous integral $\\sum_{n=1}^\\infty \\to \\int_0^\\infty dn$:",
          tex: "E_0 = \\frac{\\hbar c}{2}\\left(\\frac{L}{2\\pi}\\right)^2 \\iint d^2 k_\\perp \\int_0^{\\infty} dn\\, 2\\sqrt{|\\mathbf{k}_\\perp|^2 + \\frac{n^2\\pi^2}{d^2}}",
          citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.125)", page: "222" },
        },
        {
          title: "Subtract E₀ from E(d) per unit area and switch to polar coordinates",
          explanation:
            "Divide by $L^2$ and convert the 2D integral $\\iint d^2 k_\\perp = \\int_0^{2\\pi} d\\phi \\int_0^\\infty k\\,dk = 2\\pi \\int_0^\\infty k\\,dk$:",
          tex: "\\Delta E = \\frac{E(d) - E_0}{L^2} = \\frac{\\hbar c}{2\\pi} \\int_0^{\\infty} k\\,dk \\left( \\frac{k}{2} + \\sum_{n=1}^{\\infty} \\sqrt{k^2 + \\frac{n^2\\pi^2}{d^2}} - \\int_0^{\\infty} dn\\, \\sqrt{k^2 + \\frac{n^2\\pi^2}{d^2}} \\right)",
          mathNote:
            "Check the prefactor: $\\frac{\\hbar c}{2} \\cdot \\frac{1}{4\\pi^2} \\cdot (2\\pi) \\cdot 2 = \\frac{\\hbar c}{2\\pi}$ (pulling the factor of 2 outside gives $\\frac{k}{2}$ for $n = 0$).",
          citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.126)", page: "222" },
        },
        {
          title: "Introduce a physical UV cutoff f(k) and rescale to dimensionless u",
          explanation:
            "Multiply the integrand by a smooth cutoff $f(\\omega/c)$ that equals $1$ for $k \\ll k_{\\max}$ and vanishes for $k \\gg k_{\\max}$ (above the metal's plasma frequency, plates become transparent). Change variables to $u = \\frac{d^2 k^2}{\\pi^2}$:",
          tex: "u = \\frac{d^2 k^2}{\\pi^2} \\implies k\\,dk = \\frac{\\pi^2}{2 d^2}\\,du, \\qquad \\sqrt{k^2 + \\frac{n^2\\pi^2}{d^2}} = \\frac{\\pi}{d}\\sqrt{u + n^2}",
          mathNote:
            "Multiplying prefactors: $\\frac{\\hbar c}{2\\pi} \\cdot \\frac{\\pi^2}{2 d^2} \\cdot \\frac{\\pi}{d} = \\hbar c\\frac{\\pi^2}{4 d^3}$. This yields $\\Delta E = \\hbar c\\frac{\\pi^2}{4 d^3}\\left[\\frac{1}{2}F(0) + \\sum_{n=1}^\\infty F(n) - \\int_0^\\infty dn\\,F(n)\\right]$ with $F(n) = \\int_0^\\infty du\\,\\sqrt{u+n^2}\\,f\\!\\left(\\frac{\\pi}{d}\\sqrt{u+n^2}\\right)$.",
          citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.127)–(7.129)", page: "222–223" },
        },
        {
          title: "Shift the integration variable v = u + n² and differentiate F(n)",
          explanation:
            "Let $v = u + n^2$ ($dv = du$; as $u$ runs from $0$ to $\\infty$, $v$ runs from $n^2$ to $\\infty$). Now $n$ appears ONLY in the lower limit of the integral!",
          tex: "F(n) = \\int_{n^2}^{\\infty} dv\\, \\sqrt{v}\\, f\\!\\left(\\frac{\\pi\\sqrt{v}}{d}\\right) \\implies F'(n) = -\\sqrt{n^2}\\, f\\!\\left(\\frac{n\\pi}{d}\\right) \\frac{d(n^2)}{dn} = -2 n^2 f\\!\\left(\\frac{n\\pi}{d}\\right)",
          mathNote:
            "By the Fundamental Theorem of Calculus, $\\frac{d}{dn}\\int_{g(n)}^\\infty h(v)\\,dv = -h(g(n)) g'(n)$. Near $n = 0$, $f(n\\pi/d) = 1$ (and all derivatives of $f$ at $0$ vanish), so $F'(n) = -2n^2 \\implies F'(0) = 0$, $F''(n) = -4n \\implies F''(0) = 0$, $F'''(n) = -4 \\implies F'''(0) = -4$, and $F^{(k)}(0) = 0$ for all $k \\ge 4$!",
          citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.131)–(7.132)", page: "223" },
        },
        {
          title: "Evaluate the discrete-minus-continuous sum via Euler–Maclaurin",
          explanation:
            "For a function with $F(\\infty) = F^{(k)}(\\infty) = 0$, the Euler–Maclaurin formula expresses the exact difference between the sum and integral in terms of derivatives at $0$ and Bernoulli numbers ($B_2 = 1/6$, $B_4 = -1/30$):",
          tex: "\\frac{1}{2}F(0) + \\sum_{n=1}^{\\infty} F(n) - \\int_0^{\\infty} dn\\, F(n) = -\\frac{B_2}{2!} F'(0) - \\frac{B_4}{4!} F'''(0) - \\dots = 0 - \\frac{-1/30}{24}(-4) = -\\frac{4}{720} = -\\frac{1}{180}",
          mathNote:
            "Every higher term vanishes identically because $F^{(k)}(0) = 0$ for $k \\ge 4$, and the cutoff $k_{\\max}$ has disappeared completely!",
          citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.130)", page: "223" },
        },
        {
          title: "Obtain the Casimir energy and differentiate to get the force",
          explanation:
            "Multiply $-\\frac{1}{180}$ by the prefactor $\\hbar c\\frac{\\pi^2}{4 d^3}$ ($4 \\times 180 = 720$), then take $P(d) = -\\frac{\\partial \\Delta E}{\\partial d}$:",
          tex: "\\Delta E(d) = -\\frac{\\pi^2 \\hbar c}{720\\, d^3}, \\qquad P(d) = \\frac{F(d)}{A} = -\\frac{\\partial}{\\partial d}\\left(-\\frac{\\pi^2 \\hbar c}{720\\, d^3}\\right) = -\\frac{3\\pi^2 \\hbar c}{720\\, d^4} = -\\frac{\\pi^2 \\hbar c}{240\\, d^4}",
          mathNote:
            "Check the sign carefully: $\\frac{\\partial}{\\partial d}(-d^{-3}) = +3 d^{-4}$, so $P = -\\frac{\\partial \\Delta E}{\\partial d} = -\\frac{3}{720}\\frac{\\pi^2\\hbar c}{d^4} = -\\frac{\\pi^2\\hbar c}{240 d^4} < 0$ (attractive).",
          citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.133)–(7.134)", page: "223" },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: "fc-ch01-1",
      front:
        "What is the single-photon electric field amplitude $\\mathscr{E}_j$ in a 1D cavity vs. $\\mathscr{E}_{\\mathbf{k}}$ in a 3D periodic box, and why do they differ by $\\sqrt{2}$?",
      back: "1D standing-wave cavity: $\\mathscr{E}_j = \\left(\\frac{\\hbar\\nu_j}{\\epsilon_0 V}\\right)^{1/2}$ (S&Z Eq. 1.1.17). 3D running-wave box: $\\mathscr{E}_{\\mathbf{k}} = \\left(\\frac{\\hbar\\nu_k}{2\\epsilon_0 V}\\right)^{1/2}$ (S&Z Eq. 1.1.20). The factor of $2$ comes from $\\frac{1}{L}\\int_0^L \\sin^2(k_j z)\\,dz = \\frac{1}{2}$ vs. $|e^{i\\mathbf{k}\\cdot\\mathbf{r}}|^2 = 1$.",
      citation: { book: "SZ", chapter: 1, section: "1.1.2", equation: "(1.1.17), (1.1.20)", page: "5–6" },
    },
    {
      id: "fc-ch01-2",
      front: "What is the 3D free-space mode density $D(\\nu)\\,d\\nu$ in a cubic volume $V = L^3$ (including both polarizations)?",
      back: "$D(\\nu)\\,d\\nu = \\frac{L^3 \\nu^2}{\\pi^2 c^3}\\,d\\nu$, obtained from $\\sum_{\\mathbf{k}} \\to 2\\left(\\frac{L}{2\\pi}\\right)^3 \\int 4\\pi k^2\\,dk$ with $k = \\nu/c$.",
      citation: { book: "SZ", chapter: 1, section: "1.1.2", equation: "(1.1.23)–(1.1.26)", page: "6" },
    },
    {
      id: "fc-ch01-3",
      front: "Which components of $\\mathbf{E}(\\mathbf{r},t)$ and $\\mathbf{H}(\\mathbf{r}',t)$ commute at equal times, and which do not?",
      back: "Parallel components commute: $[E_j(\\mathbf{r},t), H_j(\\mathbf{r}',t)] = 0$. Perpendicular components do not commute: $[E_j(\\mathbf{r},t), H_k(\\mathbf{r}',t)] = -i\\hbar c^2 \\frac{\\partial}{\\partial\\ell}\\delta^{(3)}(\\mathbf{r}-\\mathbf{r}')$ for cyclic $(j,k,\\ell)$.",
      citation: { book: "SZ", chapter: 1, section: "1.1.3", equation: "(1.1.41)–(1.1.42)", page: "8" },
    },
    {
      id: "fc-ch01-4",
      front: "For a single-mode Fock state $|n\\rangle$, what are $\\langle n|E|n\\rangle$, $\\langle n|E^2|n\\rangle$, and the quadrature uncertainty product $\\Delta a_1 \\Delta a_2$?",
      back: "$\\langle n|E|n\\rangle = 0$, $\\langle n|E^2|n\\rangle = 2|\\mathscr{E}|^2(n + 1/2)$, and $\\Delta a_1 \\Delta a_2 = \\frac{1}{4}(2n + 1)$ (minimum uncertainty $\\frac{1}{4}$ ONLY at $n = 0$).",
      citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.20)–(1.2.21)", page: "11–12" },
    },
    {
      id: "fc-ch01-5",
      front: "In Welton's derivation of the Lamb shift, why does $2S_{1/2}$ shift upward while $2P_{1/2}$ does not?",
      back: "Vacuum-induced jitter smears the Coulomb spike via $\\langle\\Delta V\\rangle = \\frac{1}{6}\\langle(\\delta\\mathbf{r})^2\\rangle_{\\text{vac}} \\frac{e^2}{\\epsilon_0}|\\psi(0)|^2$. Since $|\\psi_{2S}(0)|^2 = (8\\pi a_0^3)^{-1} > 0$ while $\\psi_{2P}(0) = 0$, only $S$-states shift upward.",
      citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.3)–(1.3.6)", page: "14–15" },
    },
    {
      id: "fc-ch01-6",
      front: "In the Casimir force derivation, why does the $n = 0$ ($k_z = 0$) mode carry weight $\\frac{1}{2}F(0)$, and what is the resulting pressure $P(d)$?",
      back: "For $k_z = 0$, only ONE polarization satisfies the conducting-plate boundary conditions (vs. 2 polarizations for $n \\ge 1$). Euler–Maclaurin then yields $\\Delta E = -\\frac{\\pi^2\\hbar c}{720 d^3}$ and attractive pressure $P(d) = -\\frac{\\pi^2 \\hbar c}{240\\, d^4}$.",
      citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.124), (7.134)", page: "221–223" },
    },
  ],
  quiz: [
    {
      id: "q-ch01-1",
      prompt:
        "In a 1D cavity of length $L$, the single-mode electric field operator is $E_x(z,t) = \\mathscr{E}_j(a_j e^{-i\\nu_j t} + a_j^\\dagger e^{i\\nu_j t})\\sin(k_j z)$. For the vacuum state $|0\\rangle$, what is $\\langle 0 | E_x^2(z,t) | 0 \\rangle$?",
      options: [
        "$0$, because there are no photons in the cavity.",
        "$\\mathscr{E}_j^2 \\sin^2(k_j z)$, stationary in time and nonzero away from the nodes.",
        "$2\\mathscr{E}_j^2 \\sin^2(k_j z)$, independent of time.",
        "$\\mathscr{E}_j^2 \\cos^2(\\nu_j t) \\sin^2(k_j z)$, oscillating at $2\\nu_j$.",
      ],
      correctIndex: 1,
      explanation:
        "Expanding $E_x^2$ and taking the vacuum expectation value leaves only $\\langle 0|a_j a_j^\\dagger|0\\rangle = 1$, giving $\\langle 0|E_x^2(z,t)|0\\rangle = \\mathscr{E}_j^2 \\sin^2(k_j z)$ — stationary in time and nonzero away from the nodes.",
      citation: { book: "SZ", chapter: 1, section: "1.1.2, 1.2", equation: "(1.1.15), (1.2.21)", page: "5, 11" },
    },
    {
      id: "q-ch01-2",
      prompt:
        "Which pair of field components at the same time $t$ can be measured simultaneously with arbitrary precision?",
      options: [
        "$E_x(\\mathbf{r}, t)$ and $H_y(\\mathbf{r}', t)$",
        "$E_y(\\mathbf{r}, t)$ and $H_z(\\mathbf{r}', t)$",
        "$E_x(\\mathbf{r}, t)$ and $H_x(\\mathbf{r}', t)$",
        "None of the above — all components of $\\mathbf{E}$ and $\\mathbf{H}$ fail to commute.",
      ],
      correctIndex: 2,
      explanation:
        "By S&Z Eq. (1.1.41), parallel components $[E_j(\\mathbf{r},t), H_j(\\mathbf{r}',t)] = 0$ commute and can be measured simultaneously, whereas perpendicular components obey Eq. (1.1.42) and do not commute.",
      citation: { book: "SZ", chapter: 1, section: "1.1.3", equation: "(1.1.41)–(1.1.42)", page: "8" },
    },
    {
      id: "q-ch01-3",
      prompt:
        "In Welton's derivation of the hydrogen Lamb shift, why does the integral $\\int dk/k$ for $\\langle(\\delta\\mathbf{r})^2\\rangle_{\\text{vac}}$ require an upper cutoff $k_{\\max} = mc/\\hbar$?",
      options: [
        "Because cavity walls become transparent above optical frequencies.",
        "Because for wavelengths shorter than the Compton wavelength ($\\hbar k \\gtrsim mc$), the electron becomes relativistic and magnetic/QED effects invalidate the nonrelativistic treatment.",
        "Because the Bohr radius equals $\\hbar/(mc)$.",
        "Because photon creation operators vanish above $k_{\\max}$.",
      ],
      correctIndex: 1,
      explanation:
        "Both S&Z (p. 16) and G&K (Eq. 2.169, p. 31) show that the nonrelativistic approximation breaks down when $v/c = p/(mc) = \\hbar k/(mc) \\gtrsim 1$, i.e., for wavelengths shorter than the Compton wavelength.",
      citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.12)–(1.3.13)", page: "16" },
    },
    {
      id: "q-ch01-4",
      prompt:
        "What is the second-order correlation at zero delay, $g^{(2)}(0) = \\frac{\\langle a^\\dagger a^\\dagger a a \\rangle}{\\langle a^\\dagger a \\rangle^2}$, for a single-photon Fock state $|1\\rangle$?",
      options: ["$2$", "$1$", "$0.5$", "$0$"],
      correctIndex: 3,
      explanation:
        "For $|n\\rangle$, $\\langle n|a^\\dagger a^\\dagger a a|n\\rangle = n(n-1)$, so $g^{(2)}(0) = 1 - 1/n$. For $n = 1$, $a^2|1\\rangle = 0$, giving $g^{(2)}(0) = 0$ (perfect photon antibunching).",
      citation: { book: "SZ", chapter: 1, section: "1.2", equation: "(1.2.14)", page: "10" },
    },
    {
      id: "q-ch01-5",
      prompt:
        "If the separation $d$ between two parallel perfectly conducting Casimir plates is reduced by a factor of $3$, how does the attractive Casimir force change?",
      options: [
        "Increases by a factor of $9$",
        "Increases by a factor of $27$",
        "Increases by a factor of $81$",
        "Decreases by a factor of $81$",
      ],
      correctIndex: 2,
      explanation:
        "Since $F/A = -\\pi^2\\hbar c / (240 d^4)$ (G&K Eq. 2.182; Meystre Eq. 7.134), dividing $d$ by $3$ multiplies the attractive force by $3^4 = 81$.",
      citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.134)", page: "223" },
    },
  ],
  problems: [
    {
      id: "prob-ch01-1",
      title: "Quadrature Uncertainty Relation in a Fock State |n⟩",
      difficulty: "Core",
      statement:
        "Using Scully & Zubairy's Hermitian quadrature operators $a_1 = \\frac{1}{2}(a + a^\\dagger)$ and $a_2 = \\frac{1}{2i}(a - a^\\dagger)$ (p. 12; G&K Sec. 2.3), compute the commutator $[a_1, a_2]$ and the uncertainty product $\\Delta a_1 \\Delta a_2$ in a single-mode Fock state $|n\\rangle$. For which $n$ is the minimum uncertainty product achieved?",
      hints: [
        "Start from $[a, a^\\dagger] = 1$ to evaluate $[a_1, a_2] = \\frac{1}{4i}[a + a^\\dagger, a - a^\\dagger]$.",
        "In a Fock state $|n\\rangle$, $\\langle a_1 \\rangle = \\langle a_2 \\rangle = 0$. Expand $a_1^2 = \\frac{1}{4}(a^2 + a a^\\dagger + a^\\dagger a + (a^\\dagger)^2)$ and drop off-diagonal terms.",
        "Remember $a a^\\dagger + a^\\dagger a = 2 a^\\dagger a + 1$, so $(\\Delta a_1)^2 = (\\Delta a_2)^2 = \\frac{1}{4}(2n + 1)$.",
      ],
      solutionSteps: [
        "Compute the commutator: $[a_1, a_2] = \\frac{1}{4i}(-[a, a^\\dagger] + [a^\\dagger, a]) = \\frac{1}{4i}(-2) = \\frac{i}{2}$. Thus the Heisenberg uncertainty relation is $\\Delta a_1 \\Delta a_2 \\ge \\frac{1}{2}|\\langle[a_1, a_2]\\rangle| = \\frac{1}{4}$.",
        "Since $a|n\\rangle$ and $a^\\dagger|n\\rangle$ are orthogonal to $|n\\rangle$, $\\langle n|a_1|n\\rangle = \\langle n|a_2|n\\rangle = 0$.",
        "For the variances: $(\\Delta a_1)^2 = \\langle n|a_1^2|n\\rangle = \\frac{1}{4}\\langle n|a a^\\dagger + a^\\dagger a|n\\rangle = \\frac{1}{4}(2n + 1)$, and similarly $(\\Delta a_2)^2 = \\frac{1}{4}(2n + 1)$.",
        "Therefore $\\Delta a_1 \\Delta a_2 = \\frac{1}{4}(2n + 1)$, which reaches the minimum uncertainty value $\\frac{1}{4}$ ONLY for the vacuum state $n = 0$.",
      ],
      finalAnswerTex: "[a_1, a_2] = \\frac{i}{2}, \\qquad \\Delta a_1 \\Delta a_2 = \\frac{1}{4}(2n + 1) \\quad (\\text{minimum at } n = 0)",
      citation: { book: "SZ", chapter: 1, section: "1.2", page: "12" },
    },
    {
      id: "prob-ch01-2",
      title: "Single-Photon Field Strength in an Optical Microcavity",
      difficulty: "Midterm",
      statement:
        "Consider a 1D optical cavity of length $L = 10\\,\\mu\\text{m}$ and effective mode volume $V = 10^{-16}\\,\\text{m}^3$ supporting a fundamental mode ($j = 1$). (a) Calculate the angular frequency $\\nu_1$ and electric field per photon $\\mathscr{E}_1$. (b) What is the RMS vacuum electric field $\\Delta E_x$ at the cavity center $z = L/2$?",
      hints: [
        "Use $\\nu_j = j\\pi c / L$ (S&Z p. 3) with $j = 1$ and $L = 10^{-5}\\,\\text{m}$.",
        "Use Eq. (1.1.17): $\\mathscr{E}_1 = \\sqrt{\\hbar \\nu_1 / (\\epsilon_0 V)}$.",
        "At the antinode $z = L/2$, $\\sin(k_1 L/2) = \\sin(\\pi/2) = 1$, so for $n = 0$, $\\Delta E_x(L/2) = \\mathscr{E}_1$.",
      ],
      solutionSteps: [
        "Angular frequency: $\\nu_1 = \\frac{\\pi c}{L} = \\frac{\\pi (2.998 \\times 10^8)}{10^{-5}} \\approx 9.42 \\times 10^{13}\\text{ rad/s}$ (wavelength $\\lambda = 2L = 20\\,\\mu\\text{m}$).",
        "Electric field per photon: $\\mathscr{E}_1 = \\left(\\frac{\\hbar \\nu_1}{\\epsilon_0 V}\\right)^{1/2} = \\left(\\frac{1.055 \\times 10^{-34} \\times 9.42 \\times 10^{13}}{8.854 \\times 10^{-12} \\times 10^{-16}}\\right)^{1/2} \\approx 3.35 \\times 10^3\\text{ V/m}$.",
        "At $z = L/2$ in the vacuum state $|0\\rangle$, $\\langle 0|E_x^2|0\\rangle = \\mathscr{E}_1^2 \\sin^2(\\pi/2) = \\mathscr{E}_1^2$, so $\\Delta E_x(L/2) = \\mathscr{E}_1 \\approx 3.35\\text{ kV/m}$ — even with zero photons!",
      ],
      finalAnswerTex: "\\nu_1 \\approx 9.42 \\times 10^{13}\\text{ rad/s}, \\qquad \\Delta E_x(L/2)\\big|_{n=0} = \\mathscr{E}_1 \\approx 3.35\\text{ kV/m}",
      citation: { book: "SZ", chapter: 1, section: "1.1.1–1.1.2", equation: "(1.1.15), (1.1.17)", page: "3, 5" },
    },
    {
      id: "prob-ch01-3",
      title: "Ratio of 1S to 2S Lamb Shifts in Welton's Model",
      difficulty: "Midterm",
      statement:
        "Using Welton's formula (S&Z Eqs. 1.3.3–1.3.6; G&K Eq. 2.164), estimate the ratio of the $1S_{1/2}$ Lamb shift to the $2S_{1/2}$ Lamb shift in atomic hydrogen (neglecting the mild logarithmic dependence of $k_{\\min}$ on $n$). Recall $|\\psi_{n00}(0)|^2 = 1/(\\pi n^3 a_0^3)$.",
      hints: [
        "From Eq. (1.3.3)–(1.3.4), $\\langle \\Delta V \\rangle_{nS} \\propto |\\psi_{nS}(0)|^2$.",
        "Compare $|\\psi_{1S}(0)|^2 = 1/(\\pi a_0^3)$ with $|\\psi_{2S}(0)|^2 = 1/(8\\pi a_0^3)$.",
      ],
      solutionSteps: [
        "In Welton's model (Eq. 1.3.3), the shift is $\\langle \\Delta V \\rangle_{nS} = \\frac{1}{6}\\langle(\\delta\\mathbf{r})^2\\rangle_{\\text{vac}} \\frac{e^2}{\\epsilon_0}|\\psi_{nS}(0)|^2$.",
        "Since $|\\psi_{nS}(0)|^2 = \\frac{1}{\\pi n^3 a_0^3}$, taking the ratio for $n = 1$ vs. $n = 2$ (holding the logarithmic factor approximately fixed) gives $2^3 / 1^3 = 8$.",
        "Thus the $1S$ Lamb shift is roughly $8 \\times 1.057\\text{ GHz} \\approx 8.2\\text{ GHz}$ (experimentally $8.1728\\text{ GHz}$, measured via $1S\\text{–}2S$ two-photon spectroscopy by Hänsch and co-workers, noted on S&Z p. 16).",
      ],
      finalAnswerTex: "\\frac{\\langle \\Delta V \\rangle_{1S}}{\\langle \\Delta V \\rangle_{2S}} \\approx \\frac{|\\psi_{1S}(0)|^2}{|\\psi_{2S}(0)|^2} = 8",
      citation: { book: "SZ", chapter: 1, section: "1.3", equation: "(1.3.3)–(1.3.6)", page: "14–16" },
    },
    {
      id: "prob-ch01-4",
      title: "Casimir Force vs. Electrostatic Attraction at 100 nm",
      difficulty: "Challenge",
      statement:
        "Two perfectly conducting square plates of side $L = 1\\text{ cm}$ ($A = 10^{-4}\\text{ m}^2$) are separated by $d = 100\\text{ nm}$ in vacuum. (a) Compute the Casimir pressure $P(d)$ and total attractive force $|F|$. (b) What DC voltage $V_0$ across a parallel-plate capacitor of the same geometry would produce the same electrostatic pressure $\\frac{1}{2}\\epsilon_0 (V_0/d)^2$?",
      hints: [
        "Use $P(d) = -\\frac{\\pi^2 \\hbar c}{240 d^4}$ (G&K Eq. 2.182; Meystre Eq. 7.134) with $d = 10^{-7}\\text{ m}$.",
        "Set $\\frac{1}{2}\\epsilon_0 (V_0/d)^2 = |P(d)|$ and solve for $V_0 = d\\sqrt{2|P(d)|/\\epsilon_0}$.",
      ],
      solutionSteps: [
        "Compute Casimir pressure at $d = 10^{-7}\\text{ m}$: $|P| = \\frac{\\pi^2 (1.055 \\times 10^{-34})(2.998 \\times 10^8)}{240 (10^{-7})^4} \\approx 13.00\\text{ Pa}$.",
        "Total attractive force on $A = 10^{-4}\\text{ m}^2$: $|F| = |P| A \\approx 1.30 \\times 10^{-3}\\text{ N} = 1.30\\text{ mN}$ (a macroscopic, easily measurable millinewton force!).",
        "Equate to electrostatic pressure: $V_0 = d\\sqrt{\\frac{2|P|}{\\epsilon_0}} = 10^{-7}\\sqrt{\\frac{2(13.00)}{8.854 \\times 10^{-12}}} \\approx 0.171\\text{ V}$.",
      ],
      finalAnswerTex: "|P| \\approx 13.0\\text{ Pa}, \\qquad |F| \\approx 1.30\\text{ mN}, \\qquad V_0 \\approx 0.17\\text{ V}",
      citation: { book: "Meystre", chapter: 7, section: "7.5", equation: "(7.134)", page: "223" },
    },
  ],
};

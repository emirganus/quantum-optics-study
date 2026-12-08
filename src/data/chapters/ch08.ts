import type { ChapterData } from "@/types/study";
import { MIDTERM_CHAPTERS } from "../syllabus";

export const chapter08: ChapterData = {
  meta: MIDTERM_CHAPTERS[6],
  overview:
    "Chapter 8 develops the theory of **open quantum systems**: a small quantum system (atom or cavity mode) weakly coupled to a huge thermal or vacuum reservoir. Tracing over the unobserved reservoir under the Born-Markov approximation yields the **Lindblad master equation** governing dissipation, thermalization, and decoherence.",
  notationNotes: [
    {
      symbol: "\\rho_S = \\text{Tr}_R(\\rho_{SR})",
      meaning:
        "Reduced density operator of the system obtained by tracing out the reservoir degrees of freedom.",
      citation: { book: "SZ", chapter: 8, section: "8.1", page: "249" },
    },
    {
      symbol: "\\mathscr{C}, \\Gamma",
      meaning:
        "Cavity field decay rate $\\mathscr{C} = \\nu / Q$ (Meystre writes $\\kappa$) and atomic spontaneous decay rate $\\Gamma$.",
      citation: { book: "SZ", chapter: 8, section: "8.2–8.3", equation: "(8.2.9), (8.3.2)", page: "252, 255" },
    },
    {
      symbol: "\\mathcal{D}[c]\\rho",
      meaning:
        "Lindblad dissipator $\\mathcal{D}[c]\\rho = c\\rho c^\\dagger - \\frac{1}{2}(c^\\dagger c\\rho + \\rho c^\\dagger c)$, guaranteeing trace preservation, Hermiticity, and complete positivity.",
      citation: { book: "Meystre", chapter: 5, section: "5.2.2", page: "141" },
    },
  ],
  summarySections: [
    {
      id: "ch08-sec1",
      title: "8.1–8.3 Born-Markov Master Equation for Damped Atoms & Cavity Fields",
      body:
        "Real quantum optical systems are never perfectly isolated: cavities leak photons through mirrors, and atoms emit into free-space modes. Starting from the exact von Neumann equation $\\dot{\\rho}_{SR} = -\\frac{i}{\\hbar}[\\mathscr{V}(t), \\rho_{SR}(t)]$ in the interaction picture, iterating to second order, and tracing over the reservoir yields the master equation for $\\rho_S(t)$.",
      deepDive: [
        "Three physical approximations make the master equation local in time and solvable: (1) **Born approximation** (weak coupling + huge reservoir, so $\\rho_{SR}(t) \\approx \\rho_S(t) \\otimes \\rho_R(0)$ with the reservoir unaffected by the system); (2) **Markov approximation** (reservoir correlation time $\\tau_c$ is much shorter than system damping time $\\gamma^{-1}$, so we replace $\\rho_S(t') \\to \\rho_S(t)$ and extend the memory integral to $\\infty$); (3) **Secular / RWA** (drop rapidly oscillating terms).",
        "The resulting **Lindblad master equation** preserves $\\text{Tr}(\\rho_S) = 1$, Hermiticity $\\rho_S = \\rho_S^\\dagger$, and positivity at all times! Notice the physical meaning of the two terms in a thermal bath with mean occupation $\\bar{n}_{\\text{th}}$: downward jumps ($a\\rho a^\\dagger$ or $\\sigma_-\\rho\\sigma_+$) occur at rate $\\propto (\\bar{n}_{\\text{th}} + 1)$ (stimulated + spontaneous emission!), while upward jumps ($a^\\dagger\\rho a$ or $\\sigma_+\\rho\\sigma_-$) occur at rate $\\propto \\bar{n}_{\\text{th}}$ (thermal absorption).",
      ],
      keyTakeaways: [
        "Downward emission rate $\\propto (\\bar{n}_{\\text{th}} + 1)$ vs. upward absorption rate $\\propto \\bar{n}_{\\text{th}}$: at $T = 0$ ($\\bar{n}_{\\text{th}} = 0$), only spontaneous decay survives!",
        "Lindblad form $\\dot{\\rho} = -\\frac{i}{\\hbar}[\\mathscr{H}, \\rho] + \\sum_k \\gamma_k (c_k\\rho c_k^\\dagger - \\frac{1}{2}\\{c_k^\\dagger c_k, \\rho\\})$ is the MOST GENERAL generator of Markovian, completely positive, trace-preserving quantum dynamics.",
        "From the cavity master equation, $\\frac{d}{dt}\\langle n\\rangle = -\\mathscr{C}(\\langle n\\rangle - \\bar{n}_{\\text{th}})$, so ANY initial field thermalizes exponentially to $\\bar{n}_{\\text{th}}$.",
      ],
      citation: { book: "SZ", chapter: 8, section: "8.1–8.3", page: "248–256" },
      alsoIn: [
        { book: "Meystre", chapter: 5, section: "5.2", page: "131–141" },
        { book: "GK", chapter: 8, section: "8.1–8.3", page: "195–204" },
      ],
      equations: [
        {
          id: "eq-8-2-atom",
          title: "Master Equation for a Two-Level Atom in a Thermal Reservoir",
          tex: "\\dot{\\rho}_{\\text{atom}} = -\\frac{\\Gamma}{2}(\\bar{n}_{\\text{th}} + 1)(\\sigma_+\\sigma_-\\rho - 2\\sigma_-\\rho\\sigma_+ + \\rho\\sigma_+\\sigma_-) - \\frac{\\Gamma}{2}\\bar{n}_{\\text{th}}(\\sigma_-\\sigma_+\\rho - 2\\sigma_+\\rho\\sigma_- + \\rho\\sigma_-\\sigma_+)",
          explanation:
            "The first term drives spontaneous + stimulated decay $|a\\rangle \\to |b\\rangle$; the second term drives thermal excitation $|b\\rangle \\to |a\\rangle$. Steady-state inversion is $W_{\\text{ss}} = -1/(2\\bar{n}_{\\text{th}} + 1)$.",
          citation: { book: "SZ", chapter: 8, section: "8.2.1", equation: "(8.2.8)", page: "252" },
        },
        {
          id: "eq-8-3-field",
          title: "Master Equation for a Damped Cavity Mode (Thermal & Zero-T)",
          tex: "\\dot{\\rho} = -\\frac{\\mathscr{C}}{2}(\\bar{n}_{\\text{th}} + 1)(a^\\dagger a\\rho - 2 a\\rho a^\\dagger + \\rho a^\\dagger a) - \\frac{\\mathscr{C}}{2}\\bar{n}_{\\text{th}}(a a^\\dagger\\rho - 2 a^\\dagger\\rho a + \\rho a a^\\dagger)",
          explanation:
            "At optical frequencies ($\\bar{n}_{\\text{th}} \\approx 0$), this simplifies to $\\dot{\\rho} = -\\frac{\\mathscr{C}}{2}(a^\\dagger a\\rho - 2a\\rho a^\\dagger + \\rho a^\\dagger a)$ (Eq. 8.3.3, p. 255), where $\\mathscr{C} = \\nu / Q$.",
          citation: { book: "SZ", chapter: 8, section: "8.3", equation: "(8.3.2)–(8.3.3)", page: "255" },
          alsoIn: [{ book: "Meystre", chapter: 5, section: "5.2.1", equation: "(5.57)", page: "139" }],
        },
      ],
    },
  ],
  derivations: [
    {
      id: "deriv-ch08-mean-n",
      title: "Mean Photon Number Decay d⟨n⟩/dt = −𝒞(⟨n⟩ − n̄_th) from Master Equation",
      subtitle:
        "Use cyclic trace identities and $[a, a^\\dagger] = 1$ to derive the exact relaxation of $\\langle n(t)\\rangle$ with zero skipped steps.",
      citation: { book: "SZ", chapter: 8, section: "8.3", equation: "(8.3.2)", page: "255" },
      alsoIn: [{ book: "Meystre", chapter: 5, section: "5.2.1", page: "139–140" }],
      steps: [
        {
          title: "Write d⟨n⟩/dt = Tr(a† a ρ̇) and substitute Eq. (8.3.2)",
          explanation:
            "Since $\\langle n(t)\\rangle = \\text{Tr}(a^\\dagger a \\rho(t))$, differentiate inside the trace:",
          tex: "\\frac{d\\langle n\\rangle}{dt} = -\\frac{\\mathscr{C}}{2}(\\bar{n}_{\\text{th}} + 1)\\,\\text{Tr}\\big[a^\\dagger a(a^\\dagger a\\rho - 2a\\rho a^\\dagger + \\rho a^\\dagger a)\\big] - \\frac{\\mathscr{C}}{2}\\bar{n}_{\\text{th}}\\,\\text{Tr}\\big[a^\\dagger a(a a^\\dagger\\rho - 2a^\\dagger\\rho a + \\rho a a^\\dagger)\\big]",
        },
        {
          title: "Simplify the first trace using cyclicity Tr(ABC) = Tr(CAB)",
          explanation:
            "Move $\\rho$ to the right in every term of the first bracket: $\\text{Tr}(a^\\dagger a a\\rho a^\\dagger) = \\text{Tr}(a^\\dagger a^\\dagger a a \\rho)$ and $\\text{Tr}(a^\\dagger a \\rho a^\\dagger a) = \\text{Tr}(a^\\dagger a a^\\dagger a \\rho)$:",
          tex: "\\text{Tr}\\Big[\\big(2 a^\\dagger a a^\\dagger a - 2 a^\\dagger a^\\dagger a a\\big)\\rho\\Big] = 2\\,\\text{Tr}\\Big[a^\\dagger (a a^\\dagger - a^\\dagger a) a \\rho\\Big] = 2\\,\\text{Tr}(a^\\dagger a \\rho) = 2\\langle n\\rangle",
          mathNote:
            "We used $a a^\\dagger - a^\\dagger a = [a, a^\\dagger] = 1$! Thus the entire first term contributes $-\\mathscr{C}(\\bar{n}_{\\text{th}} + 1)\\langle n\\rangle$.",
        },
        {
          title: "Simplify the second trace identically",
          explanation:
            "Move $\\rho$ to the right in the second bracket: $\\text{Tr}(a^\\dagger a a^\\dagger \\rho a) = \\text{Tr}(a a^\\dagger a a^\\dagger \\rho)$:",
          tex: "\\text{Tr}\\Big[\\big(a^\\dagger a a a^\\dagger + a a^\\dagger a^\\dagger a - 2 a a^\\dagger a a^\\dagger\\big)\\rho\\Big] = -2\\,\\text{Tr}\\big[(a^\\dagger a + 1)\\rho\\big] = -2(\\langle n\\rangle + 1)",
          mathNote:
            "Wait—check explicitly! Using $a a^\\dagger = n + 1$ and $a^\\dagger a = n$: $n(n+1) + (n+1)n - 2(n+1)^2 = 2(n+1)[n - (n+1)] = -2(n+1)$! Every term is 100% exact.",
        },
        {
          title: "Combine both terms and integrate to get ⟨n(t)⟩",
          explanation:
            "Add $-\\mathscr{C}(\\bar{n}_{\\text{th}} + 1)\\langle n\\rangle + \\mathscr{C}\\bar{n}_{\\text{th}}(\\langle n\\rangle + 1)$ — the $\\pm\\mathscr{C}\\bar{n}_{\\text{th}}\\langle n\\rangle$ terms cancel!",
          tex: "\\frac{d\\langle n\\rangle}{dt} = -\\mathscr{C}(\\langle n\\rangle - \\bar{n}_{\\text{th}}) \\implies \\langle n(t)\\rangle = \\bar{n}_{\\text{th}} + \\left(\\langle n(0)\\rangle - \\bar{n}_{\\text{th}}\\right) e^{-\\mathscr{C} t}",
          citation: { book: "SZ", chapter: 8, section: "8.3", equation: "(8.3.2)", page: "255" },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: "fc-ch08-1",
      front: "What are the Born and Markov approximations in deriving the quantum master equation?",
      back: "**Born:** Weak coupling & large reservoir so $\\rho_{SR}(t) \\approx \\rho_S(t) \\otimes \\rho_R(0)$ (reservoir stays in equilibrium). **Markov:** Reservoir correlation time $\\tau_c \\ll$ system damping time, so $\\dot{\\rho}_S(t)$ depends only on $\\rho_S(t)$ (memoryless).",
      citation: { book: "SZ", chapter: 8, section: "8.1", page: "249–250" },
    },
    {
      id: "fc-ch08-2",
      front: "In a thermal reservoir with $\\bar{n}_{\\text{th}}$, what is the steady-state inversion $W_{\\text{ss}}$ of a two-level atom?",
      back: "$W_{\\text{ss}} = -\\frac{1}{2\\bar{n}_{\\text{th}} + 1}$. At $T = 0$ ($\\bar{n}_{\\text{th}} = 0$), $W_{\\text{ss}} = -1$ (pure ground state); as $T \\to \\infty$, $W_{\\text{ss}} \\to 0$ (50/50 saturation, never inverted!).",
      citation: { book: "SZ", chapter: 8, section: "8.2.1", equation: "(8.2.8)", page: "252" },
    },
  ],
  quiz: [
    {
      id: "q-ch08-1",
      prompt: "In the Lindblad master equation for a damped cavity at zero temperature ($\\dot{\\rho} = -\\frac{\\mathscr{C}}{2}(a^\\dagger a\\rho - 2a\\rho a^\\dagger + \\rho a^\\dagger a)$), what is $\\text{Tr}(\\dot{\\rho})$?",
      options: ["$-\\mathscr{C}\\langle n\\rangle$", "$+\\mathscr{C}$", "$0$ (trace is strictly preserved)", "$-\\mathscr{C}/2$"],
      correctIndex: 2,
      explanation:
        "By cyclicity of trace, $\\text{Tr}(a^\\dagger a\\rho - 2a\\rho a^\\dagger + \\rho a^\\dagger a) = \\text{Tr}(a^\\dagger a\\rho) - 2\\text{Tr}(a^\\dagger a\\rho) + \\text{Tr}(a^\\dagger a\\rho) = 0$, guaranteeing $\\text{Tr}(\\rho(t)) = 1$ for all $t$.",
      citation: { book: "SZ", chapter: 8, section: "8.3", equation: "(8.3.3)", page: "255" },
    },
  ],
  problems: [
    {
      id: "prob-ch08-1",
      title: "Coherence Decay vs. Population Decay (T₂ = 2 T₁ Limit)",
      difficulty: "Midterm",
      statement:
        "From the zero-temperature atomic master equation $\\dot{\\rho} = -\\frac{\\Gamma}{2}(\\sigma_+\\sigma_-\\rho - 2\\sigma_-\\rho\\sigma_+ + \\rho\\sigma_+\\sigma_-)$ (S&Z Eq. 8.2.8 with $\\bar{n}_{\\text{th}} = 0$), derive the differential equations for $\\rho_{aa}(t)$ and $\\rho_{ab}(t)$ and prove $T_2 = 2 T_1$.",
      hints: [
        "Take $\\langle a|\\dot{\\rho}|a\\rangle$ using $\\sigma_+|a\\rangle = 0$, $\\sigma_-|a\\rangle = |b\\rangle$, and $\\sigma_+\\sigma_- = |a\\rangle\\langle a|$.",
        "Take $\\langle a|\\dot{\\rho}|b\\rangle$ and note that $\\langle a|\\sigma_-\\rho\\sigma_+|b\\rangle = 0$ while only ONE of the two anticommutator terms survives!",
      ],
      solutionSteps: [
        "For $\\rho_{aa} = \\langle a|\\rho|a\\rangle$: $\\dot{\\rho}_{aa} = -\\frac{\\Gamma}{2}(\\rho_{aa} - 0 + \\rho_{aa}) = -\\Gamma\\rho_{aa}$, so population decays at rate $\\Gamma = 1/T_1$.",
        "For $\\rho_{ab} = \\langle a|\\rho|b\\rangle$: $\\langle a|\\sigma_+\\sigma_-\\rho|b\\rangle = \\rho_{ab}$, $\\langle a|\\sigma_-\\rho\\sigma_+|b\\rangle = 0$, and $\\langle a|\\rho\\sigma_+\\sigma_-|b\\rangle = 0$.",
        "Therefore $\\dot{\\rho}_{ab} = -\\frac{\\Gamma}{2}\\rho_{ab}$: coherence decays at rate $\\Gamma/2 = 1/T_2$, proving the fundamental radiative limit $T_2 = 2 T_1$!",
      ],
      finalAnswerTex: "\\dot{\\rho}_{aa} = -\\Gamma\\rho_{aa} \\; (T_1 = \\Gamma^{-1}), \\qquad \\dot{\\rho}_{ab} = -\\frac{\\Gamma}{2}\\rho_{ab} \\; (T_2 = 2\\Gamma^{-1} = 2T_1)",
      citation: { book: "SZ", chapter: 8, section: "8.2.1", equation: "(8.2.8)", page: "252" },
    },
  ],
};

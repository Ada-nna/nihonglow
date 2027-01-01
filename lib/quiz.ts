export type FocusTrack = "hydrating" | "brightening";

export type Answers = {
  skinType: string;
  goalFocus: FocusTrack | "";
  concerns: string[];
  sensitivity: string;
  budget: string;
};

export const QUESTIONS: {
  key: keyof Answers;
  title: string;
  subtitle?: string;
  multi?: boolean;
  maxSelect?: number;
  options: { label: string; hint?: string }[];
}[] = [
  {
    key: "skinType",
    title: "How does your skin usually feel by midday?",
    subtitle: "Helps us match cleansing oil vs. foam and everyday staples.",
    options: [
      { label: "Oily", hint: "Shine across T-zone; wants weightless layers" },
      { label: "Dry", hint: "Tight or flaky; loves barrier-first creams" },
      { label: "Combination", hint: "Oily T-zone, drier cheeks" },
      { label: "Comfortable", hint: "Balanced most days" },
    ],
  },
  {
    key: "goalFocus",
    title: "Hydrating vs. brightening: what comes first?",
    subtitle: "Shapes your Batch #01 J- & K-beauty priority list.",
    options: [
      {
        label: "Hydrating",
        hint: "Plump, calm, barrier-first J- & K-beauty staples",
      },
      {
        label: "Brightening",
        hint: "Target uneven tone, dullness & dark spot care",
      },
    ],
  },
  {
    key: "concerns",
    title: "Pick up to 2 focus areas",
    subtitle: "Used to tailor your routine and waitlist alerts.",
    multi: true,
    maxSelect: 2,
    options: [
      { label: "Dark spot care", hint: "Post-blemish marks & uneven tone" },
      {
        label: "Sunscreen picks",
        hint: "Daily UV protection with zero white cast",
      },
      {
        label: "Drugstore staples",
        hint: "Proven J- & K-beauty everyday basics",
      },
      { label: "Breakouts", hint: "Congestion-friendly, non-heavy picks" },
      { label: "Dryness", hint: "Moisture retention & flaking relief" },
      { label: "Large-looking pores", hint: "Texture & oil-balance support" },
    ],
  },
  {
    key: "sensitivity",
    title: "How is your sensitive skin threshold?",
    subtitle: "Does your skin sting, flush, or react easily?",
    options: [
      {
        label: "Often",
        hint: "Prioritize fragrance-free, low-irritation formulas",
      },
      { label: "Sometimes", hint: "Introduce actives slowly; patch test" },
      { label: "Rarely", hint: "Flexible across most routines" },
    ],
  },
  {
    key: "budget",
    title: "What is your budget for a full routine?",
    options: [
      { label: "Under ₦50,000" },
      { label: "₦50,000 to ₦80,000" },
      { label: "Above ₦80,000" },
    ],
  },
];

export type RoutineCard = {
  step: string;
  pick: string;
  note: string;
  tag: "Drugstore staple" | "Targeted care" | "Batch #01 note";
};

export function buildRoutine(a: Answers): {
  headline: string;
  steps: RoutineCard[];
  extras: string[];
} {
  const oilyOrCombo = a.skinType === "Oily" || a.skinType === "Combination";
  const sensitive = a.sensitivity === "Often";
  const brighteningFirst: boolean = a.goalFocus === "brightening";

  const cleanse: RoutineCard =
    a.skinType === "Oily" || a.concerns.includes("Dark spot care")
      ? {
          step: "Cleanse (PM / Double-cleanse)",
          pick: "DHC Deep Cleansing Oil (200ml) or Anua Heartleaf Pore Control Cleansing Oil → gentle foam",
          note: "Oil lifts sunscreen and excess sebum; foam clears residue. Note: 200ml+ oils are heavier in Batch #01 air freight.",
          tag: "Batch #01 note",
        }
      : {
          step: "Cleanse",
          pick: sensitive
            ? "Curél Foaming Facial Wash or Round Lab 1025 Dokdo Cleanser"
            : "COSRX Low pH Good Morning Gel Cleanser or Curél Foaming Facial Wash",
          note: "Foam vs. oil: stick with foam for quick mornings; add an oil cleanser only if wearing heavy SPF or makeup.",
          tag: "Drugstore staple",
        };

  const coreHydrateOrBrighten: RoutineCard = brighteningFirst
    ? {
        step: "Brighten & Dark Spot Care",
        pick: "Melano CC Premium Essence (20ml) or AXIS-Y Dark Spot Correcting Glow Serum (50ml)",
        note: "Compact, high-value staples for dark spot care with great weight-to-value for Batch #01.",
        tag: "Targeted care",
      }
    : {
        step: "Hydrate (Essence / Lotion)",
        pick: oilyOrCombo
          ? "COSRX Advanced Snail 96 Mucin Power Essence (100ml) or Anua Heartleaf 77% Soothing Toner"
          : "Round Lab 1025 Dokdo Toner or Hada Labo Gokujyun Lotion (heavy 500ml bottles are custom-request only)",
        note: "Layers under moisturizer to lock in water without feeling heavy in Lagos humidity.",
        tag: "Drugstore staple",
      };

  const moisturise: RoutineCard = {
    step: "Moisturise",
    pick: oilyOrCombo
      ? "Purito Oat-In Calming Gel Cream (100ml) or Torriden Dive-In Soothing Cream"
      : "Illiyoon Ceramide Ato Concentrate Cream or Curél Intensive Moisture Cream",
    note: sensitive
      ? "Sensitive skin rule: keep formulas minimal and patch test 24–48 hrs before full-face use."
      : "Lightweight gel cream for oily/combo skin; ceramide barrier cream for dry skin.",
    tag: "Drugstore staple",
  };

  const sunscreen: RoutineCard = sensitive
    ? {
        step: "Protect (AM Sunscreen)",
        pick: "SKIN1004 Madagascar Centella Hyalu-Cica Water-Fit Sun Serum (50ml) or Anessa Mild Milk",
        note: "Gentle, soothing daily SPF 50+ with no white cast. Reapply every 2–3 hrs outdoors.",
        tag: "Targeted care",
      }
    : {
        step: "Protect (AM Sunscreen)",
        pick: "Bioré UV Aqua Rich Watery Essence (70g) or Beauty of Joseon Relief Sun SPF50+ (50ml)",
        note: "Lightweight and high-demand for Batch #01, non-negotiable if you're treating dark spots.",
        tag: "Drugstore staple",
      };

  const extras: string[] = [];
  if (a.concerns.includes("Dark spot care") && !brighteningFirst) {
    extras.push(
      "Add Melano CC Premium Essence or AXIS-Y Glow Serum (PM) for targeted dark spot care.",
    );
  }
  if (a.concerns.includes("Sunscreen picks")) {
    extras.push(
      "Consider a second 50ml tube (e.g. Beauty of Joseon Relief Sun) for midday reapplication.",
    );
  }
  if (a.concerns.includes("Breakouts")) {
    extras.push(
      "Introduce one active at a time; avoid stacking strong acids with high-strength vitamin C.",
    );
  }
  if (a.concerns.includes("Large-looking pores")) {
    extras.push(
      "Pair daily SPF with consistent oil/sebum cleansing rather than harsh physical scrubs.",
    );
  }

  const headline =
    a.budget === "Under ₦50,000"
      ? "Lean Batch #01 starter (1–2 J- or K-beauty staples + SPF)"
      : "Balanced J- & K-beauty routine (customizable for Batch #01)";

  const steps = [cleanse, coreHydrateOrBrighten, moisturise, sunscreen];
  return {
    headline,
    steps,
    extras: sensitive ? extras.slice(0, 1) : extras.slice(0, 2),
  };
}

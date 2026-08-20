/*
 * Editable content for the Tutoring page.
 * Update dates/sessions here each term — nothing else in the site needs to change.
 * Rendered into the "Online Courses" panel by script.js on page load.
 */

// Single source of truth for the online-course price. Change this one line
// and every mention on the site updates.
const ONLINE_COURSE_PRICE = "£100 per student for 5 sessions";

// Summer holiday transition course price is NOT confirmed yet — the source
// deck has three conflicting figures (£150 flat / £50 "special 2026" vs
// normal £150 / no price given at all). Leave this null until Janine
// confirms; the site simply omits a summer-course price while it's null.
const SUMMER_TRANSITION_PRICE = null;

const COURSE_TERMS = [
  {
    id: "t1",
    label: "Term 1 · Algebra Basics",
    heading: "Autumn Term 1 2026 — Focus on Algebra Basics",
    tiers: [
      {
        name: "Higher",
        note: "aiming for grade 7",
        time: "9.45am – 10.45am",
        sessions: [
          { date: "3rd Oct", topic: "Expanding Brackets" },
          { date: "10th Oct", topic: "Factorising" },
          { date: "17th Oct", topic: "Solving Equations" },
          { date: "31st Oct", topic: "Simultaneous Equations" },
          { date: "7th Nov", topic: "Changing the Subject" }
        ]
      },
      {
        name: "Foundation",
        note: "aiming for grade 4",
        time: "11am – 12pm",
        sessions: [
          { date: "3rd Oct", topic: "Simplifying (collecting like terms)" },
          { date: "10th Oct", topic: "Introduction to Indices" },
          { date: "17th Oct", topic: "Solving Equations" },
          { date: "31st Oct", topic: "Expanding Brackets" },
          { date: "7th Nov", topic: "Factorising" }
        ]
      }
    ]
  },
  {
    id: "t2",
    label: "Term 2 · Ratio & Proportion",
    heading: "Autumn Term 2 2026 — Focus on Ratio and Proportion",
    tiers: [
      {
        name: "Higher",
        note: "aiming for grade 7",
        time: "9.45am – 10.45am",
        sessions: [
          { date: "14th Nov", topic: "Problem Solving with Ratio" },
          { date: "21st Nov", topic: "Combining Ratios" },
          { date: "28th Nov", topic: "Exchange Rates" },
          { date: "5th Dec", topic: "Compound Measures" },
          { date: "12th Dec", topic: "Direct & Inverse Proportion" }
        ]
      },
      {
        name: "Foundation",
        note: "aiming for grade 4",
        time: "11am – 12pm",
        sessions: [
          { date: "14th Nov", topic: "Simplifying Ratios" },
          { date: "21st Nov", topic: "Sharing an amount into a Ratio" },
          { date: "28th Nov", topic: "Best Buys" },
          { date: "5th Dec", topic: "Problem Solving with Ratio" },
          { date: "12th Dec", topic: "Combining Ratios" }
        ]
      }
    ]
  }
];

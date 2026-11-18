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
    label: "Term 1 · Geometry",
    heading: "Spring Term 1 2027 — Focus on Geometry",
    tiers: [
      {
        name: "Foundation",
        note: "aiming for grade 4",
        time: "10.30 – 11.30am",
        sessions: [
          { date: "9th Jan", topic: "Basic Angle facts" },
          { date: "16th Jan", topic: "Angles on Parallel Lines" },
          { date: "23rd Jan", topic: "Interior and Exterior Angles in Polygons" },
          { date: "30th Jan", topic: "Pythagoras Theorem" },
          { date: "6th Feb", topic: "Trigonometry" }
        ]
      }
    ]
  },
  {
    id: "t2",
    label: "Term 2 · Statistics",
    heading: "Spring Term 2 2027 — Focus on Statistics",
    tiers: [
      {
        name: "Foundation",
        note: "aiming for grade 4",
        time: "10.30 – 11.30am",
        sessions: [
          { date: "20th Feb", topic: "Probability Basics" },
          { date: "27th Feb", topic: "Probability using Venn diagrams and Tree diagrams" },
          { date: "6th Mar", topic: "Types of Charts and Graphs used for displaying data" },
          { date: "13th Mar", topic: "Averages from lists of data" },
          { date: "20th Mar", topic: "Averages from data in a table" }
        ]
      }
    ]
  }
];

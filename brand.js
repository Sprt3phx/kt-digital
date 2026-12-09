// KT Digital brand colors — the single source of truth for the site.
// Use them in classes like bg-lagoon, text-seafoam, border-sand.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        lagoon:   '#0F313A', // Deep Lagoon Teal  – primary background
        white:    '#FFFFFF', // Crisp White       – headlines, logo, cards
        seafoam:  '#179A8B', // Tropical Seafoam  – buttons, links, callout borders
        sand:     '#D6C3B1', // Warm Sand Driftwood – dividers, subheadings, secondary icons
      },
    },
  },
};

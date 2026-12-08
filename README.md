# Somewhere Between Home and Here
CCT360 · Project 3: Expressive Interfaces · Fall 2026

A fictional journey from Karachi, Pakistan, to university life in Canada. Physical keepsakes connect remembered experiences with new routines. The interface uses warmth, motion and interaction to express belonging.

## Experience
1. Karachi: open at least two memories.
2. Departure: earlier discoveries are marked, but all nine physical belongings remain available. Pack three; select again or click a packed illustration to remove it.
3. Journey: an eight-second animated crossing unlocks arrival.
4. Canada: recall all three belongings; the room grows warmer.
5. Building a life: select three new memories; warmth and recalled belongings carry forward from chapter four.
6. Belonging: the selected memories converge in a two-home atlas. Selecting both home-contact activities in Chapter 5 produces Carrying home; selecting one produces Between two worlds; neither produces Making somewhere new. These are narrative variations, not personality assessments. The heading, reflection, colour proportions and central house position change. Click an illustration or its equivalent button to revisit it.

## Technical structure
- `index.html`: content, canvas, controls.
- `style.css`: responsive Flexbox layout, warm/cool palette, selected and focus states.
- `script.js`: chapter state, arrays, toggle logic, in-place button updates, timers, canvas coordinate conversion, and animation.
- `show()` updates the chapter; `buildChoices()` creates controls once per chapter; `renderChoices()` updates their status; `choose()` changes selections; `draw()` renders each frame.

## Course references and attribution
CCT360 lecture slides, Fall 2026: Classes 1–6 (HTML, CSS, DOM, variables/functions, conditionals, arrays and loops); Class 9 (events, dynamic elements and timers); Class 10 (Canvas drawing); Class 11 (coordinate conversion, transformations and requestAnimationFrame). Selection status is communicated through colour and explicit button text; controls are updated in place using innerHTML and className to preserve keyboard focus. No external images, fonts, audio, libraries or APIs. Canvas artwork, narrative and code were developed with ChatGPT assistance; the student selected and refined the concept, setting, memories and interactions. Student review, adaptation and disclosure must follow course originality requirements. The narrative is fictional.

## Published locations
- Live project: https://zayyanzeeshanteli-eng.github.io/Expressive-Interfaces-CCT360H5-/
- Repository: https://github.com/zayyanzeeshanteli-eng/Expressive-Interfaces-CCT360H5-

This package is the revised local version; replace the repository files to deploy it.

## Visual refinement
Simplified travel-journal layout, local Arial and Georgia fonts, fewer panel borders, responsive Flexbox, and explicit selected and focus styles. Chapter progress is above the title; the choices are on the left, artwork and quotation on the right, and the layout stacks on smaller screens. The final refinement adds three conditional endings, earlier-memory labels, persistent belongings and bounded warmth updates. See TECHNICAL-NOTES.md and TESTING.md for implementation and test evidence.

## Final validation
Selection buttons expose their pressed state, and the canvas label identifies the current chapter. Recall and new-memory counters are explicit. The flight instructions describe the actual cloud animation and arrival control. See TESTING.md for the exhaustive local test scope, real countdown result and responsive checks.

# Somewhere Between Home and Here
CCT360 — Project 3: Expressive Interfaces
A fictional interactive narrative about moving from Pakistan to Canada. Home is something you carry and something you create.

## Run and publish
Open index.html with style.css and script.js in the same directory. No dependencies, internet connection or media downloads are required. To publish, create a GitHub repository, upload these four files to its root, commit, then choose Settings > Pages > Deploy from a branch > main > / (root) > Save. Copy the actual published URL and repository URL into the slide deck and Quercus. Verify the deployed experience before submitting.

## Experience
1. Pakistan: reveal at least two distinct memories.
2. Departure: select exactly three belongings, with the ability to remove a selection before departing.
3. Journey: an eight-second interval reveals arrival; animated clouds communicate distance.
4. Canada: reopen each packed item; warmth increases with each remembered object.
5. Building a life: select three new memories; the room changes as selections change.
6. Belonging: six selected objects appear in a personalized two-home composition; explore their descriptions or restart.

## Implementation
- index.html: semantic structure, canvas, controls and state display.
- style.css: warm/cool themes, Flexbox, wrapping and mobile sizing.
- script.js: state variables, arrays, functions, conditionals, for loops, DOM events, timed reveal and Canvas drawing.
- show() updates the chapter; renderChoices() creates available controls; choose() updates the arrays; draw() redraws the illustration every animation frame.

## Course references and attribution
CCT360 Web Development and Design II, Fall 2026: Classes 1–6 (HTML/CSS, DOM, variables/functions, conditionals, arrays/loops); Class 9 (events, createElement, appendChild, setInterval, clearInterval); Class 10 (Canvas setup, rectangles, arcs, lines, reusable drawing functions); Class 11 (translate, rotate, save/restore, clearRect, requestAnimationFrame, Math.sin). No external frameworks, APIs, photos, fonts or audio. The narrative and illustrations are fictional AI-assisted draft material, generated for this project; the student must review, adapt and acknowledge assistance in accordance with course requirements. No claim of a real personal migration story is made.

## Final revision
Nine Karachi memories include chilling with friends, video games, evening drive, home-cooked meal and favourite hoodie. The friends illustration depicts three people rather than cricket equipment. The experience uses fictional memories, not verified biographical details. The Canadian city and university remain unspecified. Silent by design; no external assets. Full line-by-line lecture audit is outstanding. Verify the deployed site before submission, and update the presentation with the actual website and repository URLs.

## Selection update
All selectable memories in chapters 1, 2, 4 and 5 can be deselected by clicking again. The illustration and progression requirements update accordingly. Chapter 6 remains a read-only reflection of the chosen memories.

## Physical keepsakes revision
Chapter 1 retains ordinary experiences. Chapter 2 offers nine physical belongings linked by array index to those memories. Chapters 4 and 6 display the selected belongings and reveal their associated memories. Canvas illustrations for the friends photo, recipe book, keychain and headphones use the existing drawing functions.

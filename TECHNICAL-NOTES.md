# Technical notes - Somewhere Between Home and Here

The interface is a six-state fictional narrative. It uses HTML, CSS and plain JavaScript with one Canvas. These notes describe the actual source, not hypothetical features. See README.md for attribution. Review the examples and practise explaining them independently before submission.

## State model (Classes 4-6)
`stage` starts at 0 and increments on the visible advance control. `seen` remembers opened Karachi memories, `packed` holds three physical belongings, `recalled` records the belongings reopened in Canada, and `newMemories` holds three new experiences. Integer indices link the labels, descriptions and drawings. Chapter 2 marks memories in `seen` without restricting the choices. The same arrays drive buttons and art, so there is a single source of truth.

## Selection, reversal and limits (Classes 5–6)
```js
function toggle(list,n,limit) {
  for(let i=0;i<list.length;i++) {
    if(list[i]===n) {
      list.splice(i,1);
      return;
    }
  }
  if(list.length<limit)list.push(n);
}
```
Example: packed = [0,1,7]. Clicking 1 again splices it out, returning [0,7]. `return` prevents re-adding the removed item. The selection limit blocks a fourth. `choose()` explains why, then `renderChoices()` updates button labels and the progression condition. `buildChoices()` only runs on a chapter change, so the button element is not destroyed on every click. The selected word and check mark accompany colour.

## Gated navigation (Classes 3-6)
```js
advance.style.display = 'none';
  if ((stage === 0 && seen.length >= 2) || (stage === 1 && packed.length === 3) || (stage === 2 && remaining === 0) || (stage === 3 && recalled.length === 3) || (stage === 4 && newMemories.length === 3) || stage === 5) advance.style.display = 'block';
```
Two opened memories permit packing; exactly three packed objects permit departure. Arrival waits for the countdown. Recalling three objects and choosing three new memories permit the final atlas. Deselecting before progression can hide the advance control again. This makes progression depend on participation.

## Timer (Class 9)
`show()` clears the old interval on every chapter change. In transit `remaining` starts at 8, ticks every 1000 ms, stops at zero, and calls `renderChoices()`. `restart()` resets state arrays and calls `show()`, which cancels any unfinished journey. Eight seconds is an expressive pause, not a real flight duration.

## Canvas clicks (Class 11)
```js
canvas.addEventListener('click', function(event) {
  const bounds = canvas.getBoundingClientRect();
  const x = (event.clientX - bounds.left) * (canvas.width / bounds.width);
  const y = (event.clientY - bounds.top) * (canvas.height / bounds.height);
```
The logical Canvas is 800 × 480. The displayed size depends on the viewport. Subtracting the top/left and multiplying by the logical-to-displayed scale maps a click back into drawing coordinates. In the suitcase, the rectangle test matches the three slot boundaries. In the atlas, squared distance to each circle centre is compared against 48 squared. `finalY(i)` is shared by drawing and hit-testing, so moving badges remain clickable. Buttons provide another way to select the same memory.

## Warmth, motion and persistence (Classes 9-11)
`draw()` schedules itself with `requestAnimationFrame`. Clouds and snow move with `frame`; memory circles pulse using `Math.sin`. The warmth target is recalled.length in Chapter 4 and recalled.length + newMemories.length in Chapter 5. Each frame moves the warmth value toward the target without overshooting. Chapter 5 preserves the current warmth and displays recalled keepsakes alongside new memories. A transparent amber rectangle makes the same room feel increasingly familiar. It is a visual metaphor, not temperature data.

## Three ending variations (Classes 4-6, 10-11)
```js
function endingIndex() {
  let connections = 0;
  for (let i = 0; i < newMemories.length; i++) {
    if (newMemories[i] === 5 || newMemories[i] === 6) connections++;
  }
  if (connections === 2) return 0;
  if (connections === 1) return 1;
  return 2;
}
```
New memory indices 5 and 6 mean a call back home and gaming with friends back home. If both are selected, ending 0 emphasizes maintained connections; if one, ending 1 balances the two; otherwise ending 2 emphasizes new routines. The final chapter reads the index to set the heading and reflection and uses `endingCenters` to position the home. The Canvas colour split follows the same index. All six chosen keepsakes/memories remain visible and interactive. No ending is better than another. Examples: [5,6,0] -> Carrying home; [5,0,1] -> Between two worlds; [0,1,2] -> Making somewhere new. This makes repeated visits meaningfully different while keeping six chapters.

## Design trade-offs and limitations
A linear chronology is intentional; the final state branches by choice. The application does not save across a browser refresh and does not use live data, audio or external libraries. The Canvas has a chapter-specific accessibility label and equivalent selection buttons, not a detailed screen-reader description of every visual element. Browser tests establish functionality only in the tested environment. Full course compliance and individual understanding require student review of the lecture material and implementation.

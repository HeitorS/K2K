---
name: banner-fullscreen-design
description: Ensure the first page banner occupies the full screen on initial load.
date: 2026-05-24
---

# Banner Full Screen Design

## Objective
The goal is to ensure that the home page banner (`#firstpage`) always occupies 100% of the viewport height on initial load, so that no other content (specifically the `secondpage`) is visible until the user begins scrolling.

## Current State
The `#firstpage` element currently has:
- `max-height: 1080px`
- `min-height: 90vh`

This results in the banner potentially not covering the entire screen on larger monitors or slightly showing the top of the next section.

## Proposed Changes

### CSS Modifications
Modify the `#firstpage` selector in `style.css`:
- Keep `max-height: 1080px`.
- Replace `min-height: 90vh` with `min-height: 100vh`.

### Expected Behavior
- On any screen size, the `#firstpage` section will start with a height at least equal to the full viewport height.
- The `secondpage` will be positioned immediately after the `firstpage`, effectively starting below the fold of the initial screen.
- Standard browser scrolling behavior will apply to reveal subsequent sections.

## Verification Plan
1. Open the site in a browser.
2. Verify that exactly one screen of content (`#firstpage`) is visible.
3. Verify that the top of `#secondpage` is not visible until scrolling starts.
4. Test on different screen resolutions and mobile devices to ensure the 100vh coverage is consistent.

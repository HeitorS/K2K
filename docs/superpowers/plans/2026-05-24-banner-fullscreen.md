# Banner Full Screen Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ensure the `#firstpage` banner always occupies 100% of the viewport height on initial load.

**Architecture:** Update CSS for `#firstpage` to use `min-height: 100vh` and remove the `max-height` constraint to ensure full-screen coverage across all device sizes.

**Tech Stack:** CSS

---

### Task 1: Update #firstpage height in CSS

**Files:**
- Modify: `C:/Users/Leona/Desktop/K2K_SITE_HEITOR_CAMALA/K2K/style.css`

- [ ] **Step 1: Replace the height constraints for `#firstpage`**

Locate `#firstpage` (around line 369) and change:
```css
#firstpage {
  max-height: 1080px;
  min-height: 90vh;
  background:
    linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
    url("./imgs/Hall.png") no-repeat center center/cover;
}
```
To:
```css
#firstpage {
  max-height: 1080px;
  min-height: 100vh;
  background:
    linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
    url("./imgs/Hall.png") no-repeat center center/cover;
}
```

- [ ] **Step 2: Verify the change**

Open the site in a browser. Verify that `#firstpage` fills the screen exactly and `#secondpage` is not visible until scrolling begins.

- [ ] **Step 3: Commit changes**

```bash
git add C:/Users/Leona/Desktop/K2K_SITE_HEITOR_CAMALA/K2K/style.css
git commit -m "style: update #firstpage to min-height 100vh for full-screen effect"
```

# Spur: the day-one Home, redesigned

A design exercise for [Spur](https://spurnow.com). I signed up for the 14-day trial and set it up the way a new brand would. Then I picked the screen most likely to confuse that brand, redesigned it, and built the redesign as a working frontend.

- **Design (Figma):** https://www.figma.com/design/rqwvqbezbXnXM5RiSuKSQW
- **Live prototype:** _added once GitHub Pages is on (see "Run it" below)_

## The screen: Home after skipping setup

Onboarding asks for two things up front: train the AI agent and connect a channel. Plenty of brands aren't ready to hand over their WhatsApp number on day one, so they skip both. This is the Home page they land on:

| Problem | What the brand sees |
|---|---|
| **Four statuses that disagree** | "Your trial hasn't started", "Spur is in view-only mode, choose a plan", "Included in your plan" and "Everything else is running", all on one screen. |
| **Three primary buttons** | Connect a channel, Choose a plan and Connect WhatsApp, all filled and all above the fold. |
| **Red for a normal state** | Not having connected yet is expected, but it's styled as an error, which makes paying look like the fix. |
| **Metrics for a store that hasn't started** | "Here's how your store is doing", "0 conversations vs the 30 days before" and "You're all caught up". |
| **Setup progress disappears** | Onboarding had a progress bar. After two skips, nothing tells the brand what's left to do. |

## What I changed

1. **One status, said once.** "Trial not started" appears in one badge and one plan card.
2. **One primary action.** Only the selected channel's Connect button is filled. Choosing Instagram or Messenger moves the primary action to that channel. "Choose a plan" becomes "Compare plans", because paying isn't what unlocks Spur. Connecting is.
3. **Not connected isn't red.** The day-one state uses neutral and brand tones. Red is kept for things that are actually broken.
4. **A checklist instead of fake metrics.** "Get live, 1 of 4" brings back the onboarding steps the brand skipped. The zero-value dashboard becomes a labelled preview of what will appear once they're live.
5. **The trial question answered up front.** When it starts, how long it lasts, no card needed, and what happens afterwards.

## What I'd deliberately leave alone for now

**The onboarding steps.** "Build your AI agent" and "Where do customers message you?" are clear, short, and both have a skip option. The confusion starts after the skip, so I fixed the landing screen first. Changing onboarding as well would make it impossible to tell which change moved activation.

## How the prototype works

- Connecting is **simulated**. Nothing talks to Meta or Spur. Click **Connect WhatsApp** to see the trial start and the checklist move on to step 3. Use **Reset** (bottom right) to start over.
- There's exactly one current step at a time. Click an upcoming step to open it.
- Automations stay disabled until a channel is connected, because they need a channel to send through.
- The layout is responsive down to phone width.

## Matching Spur's look

The design tokens in [`src/index.css`](src/index.css) are copied from the `:root` variables in Spur's live app: the same oklch colours, the Geist typeface and the 0.45rem radius. The Figma file holds the same tokens as variables, so the code and the design file stay in sync. Channel logos are the official marks from [Simple Icons](https://simpleicons.org) (CC0).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

A GitHub Pages workflow is included (`.github/workflows/pages.yml`). To get a live link, go to the repo's **Settings → Pages** and set **Source** to **GitHub Actions**. The site then rebuilds on every push to `main`.

---

Built by Priyadarshi with React and Vite. Design in Figma.

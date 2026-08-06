# Project 7 — website skills

The 12 skills that build, review and write a website. Pulled from `~/.claude/skills`
on 2026-07-30. Five of them were symlinks into `~/.agents/skills`; those are
**dereferenced here**, so this archive is self-contained and nothing points back at
a path that may not exist on another machine.

## Install

Drop the folders straight into your skills directory. The layout is flat and
matches what Claude Code expects, so there is nothing to rearrange.

```bash
unzip project7-website-skills.zip
cp -R project7-website-skills/*/ ~/.claude/skills/
```

Everything except `README.md` is a skill folder. Each one has a `SKILL.md` at its
root; the larger ones carry `references/` and `workflows/` alongside it.

## What is in here, and when each one fires

### Build the thing
| Skill | Size | Use it for |
|---|---|---|
| `frontend-design` | 16K | General production frontend. The broad default. |
| `design-taste-frontend` | 92K | **Anti-slop pre-flight.** Landing pages, portfolios, redesigns. Carries the banned-font and banned-palette lists and a hard pre-flight checklist. This is the one that rejected Fraunces on the roofing build. |
| `build-premium-website` | 176K | Whole animated marketing site for a named industry, React + Vite + Tailwind + GSAP. |
| `ui-ux-pro-max` | 1.7M | Deep UI/UX work, the heaviest of the set. |

### Motion
| Skill | Size | Use it for |
|---|---|---|
| `design-motion-principles` | 216K | **Two modes: create and audit.** The audit mode is the anti-slop motion gate every factory template passes through. Its `references/anti-checklist.md` is the file that catches pulsing indicators, blur-everywhere entrances and stagger spam. |
| `awwwards-animations` | 272K | Award-tier scroll work: GSAP, Motion, Lenis, pinning, horizontal scroll. |
| `gsap-scrolltrigger` | 20K | Official GreenSock ScrollTrigger reference. |
| `r3f-shaders` | 20K | React Three Fiber and shaders. Only when the work genuinely needs 3D. |

### Take a site apart
| Skill | Size | Use it for |
|---|---|---|
| `nt-site-mirror` | 104K | Capture, audit, decompose or recreate a site. The factory uses **decompose mode only**, to extract technique rather than to clone. |

### Words on the page
| Skill | Size | Use it for |
|---|---|---|
| `copywriting-master` | 3.9M | Direct-response copy. The largest skill here by far. |
| `humanizer` | 36K | Strips AI tells. Run it last, over finished copy. |
| `funnel-architect` | 32K | Funnel and offer structure. |

## Deliberately not included

Judgement calls, so you can overrule them:

- `plan-design-review` reviews a **plan**, not an interface.
- `defuddle` extracts readable content **from** the web; it is a content tool, not a
  build tool.
- `scalability`, `security`, `self-healing` are engineering reviews that apply to
  any codebase rather than to websites specifically.
- `rioa-pdf` is brand output, not web.
- The `firecrawl` plugin skills scrape and search. The factory uses them at the
  scout stage, but they are plugin-managed rather than user skills and live under
  `~/.claude/plugins/`, so they are not portable the same way.

Say the word and I will add any of them.

## How the factory chains them

The nightly Template Factory run binds them by stage, which is the sequence worth
copying if you use these outside Project 7:

```
scout      firecrawl / web search
decompose  nt-site-mirror (audit mode) + design-motion-principles (naming the motion)
build      design-taste-frontend (pre-flight) -> build-premium-website / frontend-design
           -> design-motion-principles (create) + awwwards-animations / gsap-scrolltrigger
copy       copywriting-master -> humanizer
verify     design-motion-principles (audit mode) + the design-taste-frontend checklist
```

The rule that matters: **run the pre-flight before you write code, not after.** Both
gates exist to be cheap up front and expensive to retrofit.

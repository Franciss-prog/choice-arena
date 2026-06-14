# Choice Arena

A frontend-only web app that helps people make difficult decisions by turning options into a series of simple eliminations, comparisons, and psychological decision exercises.

Instead of being another productivity tool or to-do list, Choice Arena focuses on a single problem: **people often know their options but struggle to choose one.** It reduces decision paralysis by forcing progress until a clear winner emerges.

## Problem

Modern users face constant decision overload — too many career paths, business ideas, projects, learning resources, and life choices. Most people stay stuck because they keep researching instead of deciding. Existing tools help organize information, but very few help make the actual decision.

## Solution

Choice Arena transforms decision-making into an interactive process. Users enter multiple options, and the app guides them through structured exercises that reveal priorities, preferences, and tradeoffs. The result is a single recommended choice backed by the user's own decisions.

## Target Users

- **Developers** — Which project should I build? Which technology should I learn?
- **Entrepreneurs** — Which startup idea should I pursue? Which market should I enter?
- **Students** — Which skill should I focus on? Which course should I take?
- **Creators** — Which content idea should I make next? Which platform should I prioritize?
- **General Users** — Which purchase should I make? Which goal should I pursue?

## Core Features

### Decision Creation

Users create a decision and add multiple options.

```
Decision:
What should I focus on this year?

Options:
- Build a SaaS
- Freelancing
- Learn AI
- Create Content
```

### Battle Mode

Options are presented two at a time, and the user picks their preferred one. This continues until a final winner emerges. Purpose: reduce complexity, simplify comparisons, and force prioritization.

### Elimination Mode

Users remove options instead of selecting them — many people find it easier to identify what they _don't_ want. Purpose: reveal hidden preferences and reduce decision fatigue.

### Psychology Tests

Special exercises designed around decision-making behavior:

- **Coin Flip Test** — A random option is chosen, and the user's emotional reaction is recorded to surface subconscious preferences.
- **Regret Test** — Users imagine never pursuing an option, helping identify long-term importance.
- **Future Self Test** — Users choose the option their future self would be proud of, encouraging long-term thinking.

### Results Screen

Presents the final winner, rankings, decision path, and eliminated options — providing clarity and confidence in the outcome.

### Decision History

Stores previous decisions locally so users can review past choices, winning options, and decision dates — helping them track patterns over time.

## Unique Value Proposition

Most apps help users **organize, plan, research, and track**. Choice Arena helps users **choose**. The product is designed around action, not organization.

## Technical Scope

**Frontend only** — no backend required for the MVP. Data is stored locally.

**Technologies:**

- SvelteKit
- Tailwind CSS
- Svelte Motion
- Lucide Icons
- LocalStorage

**Optional future integrations:**

- OpenAI
- Gemini
- Claude

## MVP Scope

**Included:**

- Create decision
- Add options
- Battle mode
- Winner calculation
- Results page
- Local history

## Long-Term Vision

Become a decision-making platform where users can compare life choices, evaluate business ideas, prioritize goals, validate projects, and reduce overthinking.

> Help people stop endlessly thinking and confidently choose a direction.

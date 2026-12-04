# Product

<!-- impeccable:product-schema 1 -->

This file is a short index of product truth. The sources below hold the detail and win over this file; keep it pointing, not copying.

- `CLAUDE.md`: what the repo builds, hosting constraints, product rules.
- `docs/bash-summary.md`: product, modules, money, personas and use cases in brief.
- `docs/founding-document.html`: the full founding document (search it, do not load it whole).
- `docs/spec.md`: the product spec for the whole Demo.
- `GLOSSARY.md`: canonical terms (Site, Platform, Tour, Choice point, Event feature, Wallet, Guardian, Hero world...).
- `docs/status.md`: current stage and decisions, including "Stage 3 decisions" (the binding design brief).
- `docs/adr/`: architecture decisions.

## Platform

web

## Users

Primary: event organisers like Ana (44, planning her daughter's festa de 15 anos, no time, wants to see the party before paying and one person to call). The Platform is designed as a real product for them.

Context: the Demo ships as a case study for the Norte Ventures Compass program. Reviewers meet it on desktop and must understand Bash within a few minutes, through the Site and the Tour (Ana's story through the real Platform screens). Other personas (producers, corporate EAs, suppliers) are in `docs/bash-summary.md`; only the organiser view is built.

## Product Purpose

Bash (an invented company, set in 2035) is an agent-first event platform: AI agents and people plan, see, contract, pay for and run real events, with a named human Guardian accountable for every event. One line: "AI plans, Bash makes it real, and a human answers for it." The Demo is the Site (Bash's institutional website in 2035) leading into the Platform (the organiser app) with a guided Tour. Success: a reviewer believes Bash could exist and grasps its mechanism in minutes.

## Positioning

Bash holds the transaction (Wallet with escrow, standard contracts, sinais), verifies physical supply, lets people see the event before it exists (3D Studio), and puts a named Guardian on every event. Details: `docs/bash-summary.md` (thesis, competition and moats).

## Operating Context

The organiser works event-centric: Workspace home, then one Event overview with its Event features, Guardian card and Studio preview, then Contracts, Wallet, Guests and run sheet, Financials. The Tour drives these real screens from the event state (ADR 0002) and pauses at Choice points. Brazilian reality is kept (R$, Pix, sinal, notas fiscais) in an English UI.

## Capabilities and Constraints

- Static site, no backend; fake data in the frontend; state in memory. Hosted under a subpath (`antoniobento.me/bash/`): relative paths, hash routes, no outside requests, nothing that can bill.
- Desktop-first: the Site is responsive; the Platform, Tour and 3D Studio only need to be usable on mobile.
- Every Platform screen exists; unbuilt ones show "coming soon", never a dead end.
- Terms follow `GLOSSARY.md`. Written content has no em dashes.

## Brand Commitments

Name "Bash", wordmark "bash" in lowercase. The binding visual brief (palette, fonts, wordmark, references) is in `docs/status.md` under "Stage 3 decisions".

## Evidence on Hand

Market numbers in the founding document are hypotheses unless marked as reported. There are no real customers, testimonials, press or photos; supplier names, prices and photos are made in stage 4. Do not fabricate proof presented as real outside the 2035 fiction.

## Product Principles

1. Trust is the product: money, contracts and status must read as exact and calm.
2. A real product, not a mock-up: every screen works on the event state and every route ends somewhere.
3. Understood in minutes: the Site and Tour explain Bash without a manual.
4. A party, not a bank: the event's joy shows in key moments, never at the cost of clarity.

## Accessibility & Inclusion

WCAG 2.2 AA for the Site and the Platform: contrast, visible focus, keyboard use, status never by colour alone (icon and label), `prefers-reduced-motion` respected.

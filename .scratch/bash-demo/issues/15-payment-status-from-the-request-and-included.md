# 15: Payment status from the request on, and Included

**Stage:** 4 (Platform depth), release 4a

**Spec:** `docs/spec.md` (stories 39, 145 to 147; Implementation Decisions: Platform depth (stage 4), "Event state: Payment status"); `GLOSSARY.md` (Payment status); critique F2 in `docs/status.md`

**What to build:** Nothing looks paid before it is booked. A feature not yet requested has no Payment status: its cell shows a quiet dash, read as "no payments yet" by screen readers. Features included with the venue (Generator, Cleaning) show a new fourth Payment status, **Included**: never due, never paid, a quiet grey badge. "Up to date" keeps its tint but gets a neutral clock icon; a check is reserved for Paid in full, so a check always means money has moved.

**Blocked by:** 14 (Packages in the event state)

**Status:** ready-for-agent

- [ ] The event state gives no Payment status before a feature is requested, and Included for Included with venue features
- [ ] Every screen that shows Payment status (Event overview, Contracts, Wallet, Financials) shows the dash or the Included badge; the dash has accessible text "no payments yet"
- [ ] Up to date shows a clock icon; Paid in full keeps the check; DESIGN.md's status badge section updated
- [ ] Tests: "a feature not yet requested has no Payment status"; "Included features stay Included through finalising"; "every feature with a price ends Paid in full"
- [ ] `npm test` and `npm run build` pass

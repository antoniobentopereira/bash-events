# 33: Guardian panel and the tip's Kept status

**Stage:** 4 (Platform depth), release 4b

**Spec:** `docs/spec.md` (stories 159, 160, 183 to 186; Implementation Decisions: Platform depth (stage 4), "Guardian panel", "Event state: the Guardian's tip", "Contracts screens"); critique F10 in `docs/status.md`

**What to build:** Juliana is one click away on any screen, and her tip never lapses silently or reads as a reproach.

- **Guardian panel.** Juliana's avatar in the sidebar opens a panel sliding in from the right on any Platform screen (replacing the scroll to the Guardian card): a short scripted thread with Juliana that opens with her tip and its Apply while the tip is Open or Applied; Call shows her hours (9:00 to 18:00) and that the ops centre covers the night.
- **Tip status Kept.** A fourth status beside Open, Applied and Done: Sound requested with another Package. The Guardian card then says "You kept the Large system. Sound is booked." with no Apply; card and panel read the same status.
- **Sign-all dialog.** While the tip is Open, a note above the list: "Juliana suggested Sound A's Small system (saves R$4.000). Signing now books the Large system." with a ghost "See the tip first" that closes the dialog and opens the panel on the tip.

The Tour's tip Choice point (step 5) comes before signing, so it never shows the note; it keeps using the Guardian card.

Design with Impeccable: `/impeccable shape` before building; the panel is a dialog (focus, Escape, return focus).

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Test: "requesting Sound with its Large system while the tip is Open leaves the tip Kept"; the Open, Applied and Done tests still pass
- [x] The panel opens from the avatar on every Platform screen (and the phone sheet); thread, Apply and Call work
- [x] The card's Kept line replaces "can no longer be applied"; card and panel agree in every status
- [x] The sign-all note and "See the tip first" appear only while the tip is Open
- [x] Tour step 5 and the 14-step Tour run to the end; keyboard and screen reader usable; usable at 390
- [x] DESIGN.md updated by hand ("Guardian panel"; the `/impeccable document` sidecar refresh is left for ticket 36)
- [x] `npm test` and `npm run build` pass; checked in a browser at 1440 and 390

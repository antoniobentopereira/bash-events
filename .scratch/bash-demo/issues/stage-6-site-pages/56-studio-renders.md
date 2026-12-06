# 56: Studio renders

**Stage:** 6 (Site pages), release 6

**Spec:** `docs/spec.md` (stories 243 to 275; Implementation Decisions: "Site pages (stage 6)", "Site landing (stages 6 and 7)"); binding record: "Stage 6 decisions" in `docs/status.md`

**What to build:** The Home 3D Studio band shows 2 or 3 photoreal renders under its coded overlays. **Run only after Antonio's film production has finished (ask him first).** Show Antonio the prompts from the copy doc; on his OK, generate them with the Higgsfield MCP (Nano Banana Pro, about 2 credits each, from the credits already in the account; never buy credits; no logos or recognisable people), Antonio picks, convert to WebP (about 200 KB at most, bundled) and swap them in for the coded venue; the overlays align with the render. If generation is not possible, the coded venue stays.

**Blocked by:** 51 (Home, second half); Antonio confirms the film production is done

**Status:** done

- [x] Antonio confirmed the film is done and approved the prompts
- [x] Renders generated, picked by Antonio, bundled as WebP
- [x] Overlays line up with the render; checked by looking
- [x] `npm run build` passes

## Comments

- 2026-12-06: Film placed on Home (separate commit). Prompts 1 to 3 approved; 0.4 credits in the account, so renders run on the free unlimited allowance only. Job ids in `docs/status.md`.
- 2026-12-06: Antonio picked render 1 (glass hall) without waiting for render 2; one render ships, `src/assets/site/studio-render.webp`, overlays redrawn through a calibrated perspective projection. Checked by screenshots at 1440 and 820 px; build passes.

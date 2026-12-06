# Hero world in SVG and canvas, not Three.js

The Site Home's Hero world (an isometric world that cycles through events, rebuilt by swarms of cursors) is drawn in 2.5D: isometric SVG for the scenes, animated with a GSAP timeline, plus a canvas layer on top for the swarms of cursors and the crowds of dots, which are too many moving pieces for SVG.

Three.js (react-three-fiber) is already in the stack for the 3D Studio (ADR 0001), so reusing it was the obvious alternative. We chose SVG because the reference (party.animade.tv) is flat isometric illustration, which is crisp at any size and much cheaper to draw and animate in SVG than to model in 3D, and because a light Site Home loads fast. Three.js stays only in the 3D Studio.

**Amended (stage 7 grill, 2026-12-06).** GSAP drives only the Hero world's timed loop. Lenis and GSAP ScrollTrigger, first planned for scroll on the whole Site, are dropped: smooth-scroll takeover is heavy and risky on phones and trackpads, and the stage 6 CSS ease-in on scroll already covers the Site.

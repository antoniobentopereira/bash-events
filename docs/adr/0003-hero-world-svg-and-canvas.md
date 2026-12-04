# Hero world in SVG and canvas, not Three.js

The Site Home's Hero world (an isometric world that cycles through events, rebuilt by swarms of cursors) is drawn in 2.5D: isometric SVG for the scenes and characters, animated with GSAP, plus a canvas layer on top for the swarms of cursors and the crowds of dots, which are too many moving pieces for SVG. GSAP ScrollTrigger and Lenis handle scroll on the Site.

Three.js (react-three-fiber) is already in the stack for the 3D Studio (ADR 0001), so reusing it was the obvious alternative. We chose SVG because the reference (party.animade.tv) is flat isometric illustration, which is crisp at any size and much cheaper to draw and animate in SVG than to model in 3D, and because a light Site Home loads fast. Three.js stays only in the 3D Studio.

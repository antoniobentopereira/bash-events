# Vite + React + TypeScript, not Svelte

The Demo is built with Vite, React and TypeScript, with Vitest for tests. The sibling `vc-map` project uses Svelte, and matching it was the obvious alternative, but React's ecosystem fits this project's two hardest parts better: react-three-fiber for the 3D Studio and shadcn-style component libraries for the Platform screens. Both stacks release to mysite the same way (`docs/release-to-mysite.md`).

Note (stage 3): we later chose plain CSS with variables and a few hand-picked components over Tailwind and shadcn-style libraries; React still fits for react-three-fiber.

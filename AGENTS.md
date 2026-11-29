# AGENTS.md — Personal Developer Portfolio

This file defines the project context, design principles, architecture constraints, and working rules for AI coding agents contributing to this repository.

## 1. Project Goal

Build a polished personal portfolio for a software developer. The site should feel like a crafted digital experience rather than a conventional template: confident typography, generous spacing, a restrained retro-futurist visual language, and carefully integrated 3D/WebGL details.

The project takes **technical and design inspiration** from the Codrops article *Inside HAOQI.DESIGN: Letting DOM and WebGL Share a Retro-Futurist Stage* (15 August 2026). It is an independent implementation. Do not copy the reference site's assets, source code, exact composition, or identity.

Reference:
- https://tympanus.net/codrops/2026/08/15/inside-haoqi-design-letting-dom-and-webgl-share-a-retro-futurist-stage/

## 2. Existing Project Context

### Stack

The project is being developed with:
- React + TypeScript + Vite
- Three.js
- React Three Fiber (R3F) and Drei
- Motion (`motion/react`)
- Lenis for smooth scrolling
- CSS for layout and visual styling
- Lucide React for interface icons

Before adding, removing, or upgrading a dependency, inspect `package.json` and the lockfile. Preserve the existing package manager and versions. Do not migrate the app to Next.js or another framework unless explicitly requested.

### Current design direction

- The hero is centered around a 3D typographic object containing the developer's name: **Oswaldo Da Conceicao**.
- A DOM text layer sits in front of the 3D name and displays **“i'm a software developer”**. It scrambles on hover and should also work on keyboard focus.
- The 3D text must remain fully visible and legible across screen sizes. Avoid clipping at the left or right edges.
- The planned content sections are Hero, Selected Works, About, Playground, and Contact. Do not add a timeline section unless requested.
- Initial portfolio projects include Gencara, Screener, and Codex. Verify project details from repository content or user-provided information before inventing claims, metrics, or features.

### Known/expected code areas

The repository has been discussed with a structure similar to:

```text
src/
  components/
    animations/
  features/
    webgl/
      WebGLStage.tsx
      Scene.tsx
      objects/
        HeroName3D.tsx
  sections/
    hero/
      Hero.tsx
    works/
      SelectedWorks.tsx
  styles/
    sections/
```

This is contextual guidance, not a guarantee that every file exists or has exactly this path. **Inspect the actual repository before editing.** Follow its current conventions rather than creating duplicate components or parallel structures.

## 3. Core Design Principle: DOM Owns Structure, WebGL Adds the Special Layer

Keep a clear division of responsibility:

### DOM and CSS own

- Semantic page structure and content
- Headings, body text, links, buttons, navigation, and forms
- Responsive layout and CSS Grid/Flexbox
- Accessibility, keyboard navigation, focus states, and readable fallbacks
- Project cards and their content
- Ordinary transitions that CSS or Motion can handle well

### WebGL owns

- The 3D hero typography and other genuinely spatial objects
- Shader-based refraction, distortion, chromatic effects, or image transitions when they materially improve the experience
- Visual effects that need a shared 3D scene or GPU processing

Do not move ordinary text, navigation, project metadata, or the entire page layout into a canvas. Do not use WebGL just because it is available. A visitor must still be able to understand and navigate the portfolio when WebGL is unavailable or disabled.

## 4. DOM and WebGL Synchronization

The Codrops reference's most important engineering lesson is that synchronized visuals need a reliable shared source of input—not separate approximations in each subsystem.

### Scroll synchronization

- Lenis is the smooth-scroll source of truth whenever smooth scrolling is enabled.
- Do not let DOM and WebGL independently derive scroll position from unrelated sources.
- Do not read `window.scrollY` as a substitute for Lenis scroll state when a custom scroll root or Lenis-managed scroll is in use.
- If a future WebGL effect must follow page scroll, introduce a small shared scroll store/bus. Publish a snapshot containing only the values actually needed, such as `scrollTop`, `progress`, `velocity`, and `direction`.
- Keep high-frequency frame data outside React state. R3F `useFrame` consumers should read a mutable snapshot/ref or external store without causing React renders every frame.
- If scroll-linked WebGL visibly drifts behind the DOM, consolidate the animation-frame ownership: disable Lenis automatic RAF and advance Lenis from the R3F/render loop (for example through R3F's `addEffect`), then publish the scroll snapshot before dependent frame consumers run.
- Do **not** introduce a custom shared RAF architecture pre-emptively when no WebGL element depends on scroll. Keep the current simpler setup until synchronization is an actual requirement.
- Clean up event subscriptions and frame callbacks on unmount.

### Pointer synchronization

- If several DOM and WebGL effects use pointer position, normalize browser pointer coordinates once and share them through a PointerBus/store.
- Use one documented coordinate convention, preferably normalized UV coordinates in the 0–1 range, with an explicit `inside` flag.
- Handle `pointerleave`, window blur, and hidden-tab state. Return the pointer to a neutral center state when it is no longer active so effects settle smoothly rather than resuming from stale coordinates.
- Keep mutable pointer values available to R3F without triggering a React render on every pointer event.
- Subscribe React components only when pointer values are needed for DOM output.
- Avoid adding separate global pointer listeners for every visual effect.

## 5. DOM-to-WebGL Layout Mirroring

Only use this pattern if a future feature requires a WebGL image/effect to align exactly with a DOM project card or image.

- CSS Grid and the DOM remain responsible for card placement and dimensions.
- Keep a transparent or visually neutral DOM placeholder as the source of truth for each image's layout box.
- Measure layout through a shared sampler/cache rather than calling `getBoundingClientRect()` independently for every card on every frame.
- Batch measurements and update them on relevant layout changes, resize, and scroll. Use cached rectangles for frame-time consumers.
- Account for the coordinate difference: DOM coordinates normally start at the top-left, while WebGL UV coordinates conventionally start at the bottom-left. Make the Y-axis conversion explicit and test it.
- Render only images that are ready and sufficiently near the viewport. Hide or pause offscreen meshes and reset transient reveal progress when appropriate.
- Avoid one fullscreen shader mesh per card across the entire page without visibility culling; fullscreen meshes can cause substantial overdraw.
- Keep the DOM image/content as the fallback and accessible representation.

Do not build a DOM/WebGL rectangle cache until a feature actually needs this alignment.

## 6. Visual Language and Interaction Rules

Use a coherent visual vocabulary rather than adding unrelated effects to every section.

Preferred motifs, used selectively:
- Strong editorial typography and generous negative space
- Restrained glass, translucent surfaces, controlled refraction, and colored light
- Dot-matrix or pixel-cell reveals for selected image transitions
- Character scrambling/decoding for short interface labels
- Subtle optical highlights or star-filter-like streaks only around meaningful bright highlights
- A consistent motion curve and timing language across sections

Rules:
- Effects should support hierarchy, atmosphere, or feedback—not obscure content.
- Do not put a shader, blur, glow, gradient, or animation on every element.
- Reuse visual rules across related interactions, but do not force every component to use the same effect.
- Hover effects must have equivalent keyboard-focus behavior where applicable.
- Touch devices do not have hover. Provide a useful tap/static state instead of hiding essential content behind hover.
- Scramble effects must resolve to the intended text and must never make essential information permanently unreadable.
- If multiple text elements need scrambling, prefer a shared ticker/scheduler rather than one independent timer per character or component.
- Do not reproduce HAOQI's exact “hello” centerpiece, project-grid transition, stickers, or brand treatment. Translate the underlying principles into this portfolio's own identity.

## 7. Hero: 3D Name and DOM Overlay

Treat the hero as one composed scene with distinct DOM and WebGL layers.

- The 3D name is the spatial centerpiece; the role statement is DOM text layered in front of it.
- Keep the role statement selectable, semantic, and accessible. Do not bake it into the 3D geometry.
- Preserve the required wording unless the user changes it: `Oswaldo Da Conceicao` and `i'm a software developer`.
- Ensure the 3D name fits the available canvas viewport. Prefer measuring text bounds or using a camera-fit calculation over repeatedly guessing CSS overflow values.
- Check camera frustum, camera distance/FOV, object scale, text geometry width, and responsive viewport changes before diagnosing edge clipping as a CSS issue.
- Keep canvas and parent stacking contexts intentional. Avoid `overflow: hidden` on wrappers that unintentionally cut off the 3D composition; do not use `overflow: visible` as a substitute for correct camera framing.
- Keep the DOM overlay above the canvas with a deliberate z-index and pointer-event strategy. The overlay should receive hover/focus when intended without blocking unrelated page interactions.
- Provide a graceful fallback if WebGL fails or the device cannot render the scene.

## 8. Selected Works and Project Content

- Use DOM and CSS Grid for project cards, titles, descriptions, tags, and links.
- Prefer real project screenshots or carefully designed previews over generic decorative placeholders once assets are available.
- Keep project content data-driven when it improves maintainability, but do not over-generalize a simple section.
- Project hover effects may use Motion/CSS first. A shader-based image reveal is an optional enhancement, not a requirement.
- If implementing a dot-matrix reveal, make the base image visible without hover and ensure the alternate image is not required to understand the project.
- Include meaningful alt text for informative images. Mark purely decorative visuals as decorative.
- Each project should clearly communicate what it does, the developer's contribution, and the relevant technology. Do not invent outcomes or numerical performance claims.
- Project links must be real and verified. Do not add placeholder `href="#"` links that appear functional.

## 9. Motion, Smooth Scrolling, and Reduced Motion

- Use the existing Motion and Lenis setup where possible. Avoid introducing another animation or smooth-scroll library.
- Keep one clear owner for each animation. Do not animate the same property simultaneously in CSS, Motion, and a WebGL frame loop.
- Prefer transform and opacity for routine transitions.
- Keep scroll-triggered reveals subtle and avoid hiding important content until an animation runs.
- Respect `prefers-reduced-motion`. In reduced-motion mode, disable or greatly simplify parallax, continuous rotation, scramble effects, scroll-linked transitions, and shader reveals. Show the final readable state immediately.
- Avoid large layout shifts caused by late-loading fonts, images, or canvas content.
- Ensure smooth scrolling does not break anchors, keyboard navigation, browser history, or normal touch scrolling.

## 10. WebGL Performance and Resilience

Treat performance—especially on mobile—as a design constraint from the beginning.

- Keep the number of WebGL canvases and rendering contexts low. Reuse a scene/canvas for effects that belong together where practical.
- Set an intentional pixel-ratio ceiling. Do not render unnecessarily at the full device pixel ratio on high-density mobile screens.
- Avoid per-frame object allocation, React state updates, expensive layout reads, and unnecessary material recompilation inside `useFrame`.
- Reuse geometries, materials, textures, and shader resources where appropriate; dispose of resources that the component owns when they are no longer needed.
- Lazy-load nonessential heavy WebGL features when practical.
- Pause or reduce offscreen and tab-hidden work when possible.
- Prefer simpler materials/effects on constrained devices. Do not assume desktop GPU capability.
- Provide a static DOM/CSS fallback for essential content and meaningful visual context.
- Test on a mobile viewport and with reduced motion, not only on a desktop development machine.

## 11. Accessibility and Responsive Behavior

- Use semantic HTML for sections, headings, buttons, links, and forms.
- Maintain a logical heading hierarchy and visible keyboard focus.
- Never communicate project meaning through color or animation alone.
- Ensure text contrast and comfortable reading sizes in both supported themes, if light/dark theming is enabled.
- Make interactive targets usable on touch screens.
- Test at narrow mobile widths, tablet widths, and wide desktop widths.
- Check for horizontal overflow, clipped text, overlapping layers, and controls hidden beneath the canvas.
- Do not disable browser zoom or native keyboard behavior.

## 12. Code and Repository Working Rules

Before changing code:
1. Inspect the current component tree, relevant files, `package.json`, and project scripts.
2. Identify the smallest set of files needed for the requested change.
3. Preserve working behavior and existing naming/style conventions.
4. Check whether a reusable component or utility already exists before creating another one.

While changing code:
- Use TypeScript types for shared data and component interfaces.
- Keep components focused and avoid unnecessary abstractions.
- Keep WebGL-specific code under the existing WebGL feature area where possible.
- Keep section styling near the existing section stylesheet conventions.
- Avoid broad rewrites when a targeted fix is sufficient.
- Do not silently remove content, sections, dependencies, or behavior.
- Do not add a dependency for a feature that can be implemented cleanly with the current stack.
- Do not hard-code secrets, API keys, or private credentials.
- Do not fabricate portfolio facts, testimonials, client names, employment details, or project metrics.

After changing code:
1. Run the scripts that actually exist in `package.json` (for example typecheck, lint, and build). Do not assume a script exists.
2. Fix errors introduced by the change; report pre-existing failures separately.
3. Review the result at desktop and mobile sizes.
4. Check console errors, WebGL warnings, layout overflow, keyboard focus, and reduced-motion behavior when relevant.
5. Summarize what changed, which files changed, tests/checks performed, and any remaining limitation.

## 13. Collaboration Style

The user is building and learning this project incrementally.

- Explain the intent of nontrivial architectural changes and why they are appropriate.
- Prefer guidance, focused code changes, and small verifiable steps over replacing large parts of the project without need.
- When the user explicitly asks for a complete file or complete implementation, provide it.
- Do not ask the user to repeat information already established in the project context.
- If a detail is unknown, inspect the repository first. If it cannot be inspected, state the assumption instead of presenting it as a verified fact.

## 14. Reference Article: Principles to Apply

The Codrops article describes these transferable techniques. Apply them only when the portfolio has a real need for them:

1. **One frame, one scroll truth:** when WebGL visuals follow Lenis scrolling, advance Lenis and publish scroll state in a coordinated frame loop to prevent one-frame lag.
2. **One pointer coordinate system:** normalize pointer input once and share it between DOM and WebGL effects, including a pointer-inside/leave state.
3. **DOM-first project layout:** let CSS Grid place project cards; WebGL should mirror their measured rectangles only for effects that need exact alignment.
4. **Visible-area rendering:** do not spend GPU time on image meshes far outside the viewport.
5. **Progressive enhancement:** project content remains readable and usable without shader effects; reduced motion shows the final state directly.
6. **A coherent visual grammar:** repeat a small set of motifs—such as cells, decoded characters, and optical highlights—rather than adding unrelated effects.
7. **Performance planned early:** define mobile fallbacks, pixel-ratio limits, and shutoff conditions before the visual system grows.

The article's implementation details are a reference, not a mandate. Prefer the simplest architecture that satisfies the current feature.

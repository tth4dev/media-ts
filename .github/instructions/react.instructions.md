---
applyTo: 'apps/web/app/**/*.tsx'
description: 'Use when: editing React route or component files in the web application.'
---

- Keep browser-only APIs out of server execution paths.
- Reuse `@mediats/ui` components instead of duplicating shared components.
- Preserve semantic HTML, keyboard interaction, and visible focus states.
- Do not use `useEffect` by default. Prefer rendering derived values directly, event handlers for user-triggered work, `useMemo` for expensive calculations, `useReducer` for complex state transitions, and refs for non-render state.
- Use `useEffect` only when synchronizing with an external system cannot be avoided; document why the alternative is insufficient and obtain explicit approval before adding it.

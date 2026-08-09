---
applyTo: '{apps,packages}/**/*.{ts,tsx}'
description: 'Use when: creating, editing, or reviewing TypeScript and React source for clean, maintainable code.'
---

# Clean code rules

- Keep modules, functions, and components cohesive: one clear responsibility and one level of abstraction per function. Extract a named unit when it improves comprehension or reuse; do not fragment trivial logic.
- Use intention-revealing names. Prefer domain language over abbreviations and avoid generic names such as `data`, `item`, `value`, `utils`, or `helper` unless their narrow scope makes the meaning obvious.
- Prefer simple control flow: use guard clauses to reduce nesting, keep conditionals readable, and avoid boolean flags that change unrelated behavior.
- Model invalid states out of the type system where practical. Do not use `any`, unsafe type assertions, or non-null assertions to bypass uncertainty; validate untrusted input at its boundary.
- Keep side effects at explicit boundaries. Write pure functions and derived values by default; isolate I/O, mutations, routing, and external-system calls behind small, named interfaces.
- Avoid duplication of behavior, business rules, and literals. Extract a shared constant, type, component, or function only after a real common concept exists.
- Favor immutable updates. Do not mutate function arguments, props, shared module state, or state objects in place.
- Remove dead code, commented-out implementations, unused exports, and speculative abstractions. Comments should explain non-obvious decisions or constraints, not restate code.
- Handle expected failures deliberately. Return or render meaningful error states; never silently swallow exceptions.
- Keep public APIs minimal. Export only what another module needs and preserve existing contracts unless the approved change requires a breaking change.
- Add or update focused tests for behavior changes, including edge cases implied by the specification.

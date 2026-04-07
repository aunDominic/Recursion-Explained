# Motion Canvas Workflow In This Repo

This project is a standard Motion Canvas setup with one project entrypoint and scene files loaded through Vite.

## Repo wiring

- [src/project.ts](/Users/dominic/CS%20Projects/RecursionExplained/recursively/src/project.ts) registers scenes with `makeProject`.
- Scene files live under [src/scenes/](/Users/dominic/CS%20Projects/RecursionExplained/recursively/src/scenes).
- A scene is imported with `?scene`, for example:

```ts
import example from './scenes/example?scene';
```

- The file you usually edit first is [src/scenes/example.tsx](/Users/dominic/CS%20Projects/RecursionExplained/recursively/src/scenes/example.tsx).

## Mental model

Motion Canvas scenes are generator functions.

- `yield` means: render the current frame and resume later.
- `yield*` means: hand control to another tween or generator.
- Tweens are generators returned by signals like `node.opacity(1, 0.8)`.
- Flow helpers combine generators:
  - `all(...)` runs animations together.
  - `sequence(delay, ...)` starts them with a stagger.
  - `waitFor(seconds)` pauses the scene.

If an animation is not playing, the first thing to check is whether it should be `yield*` instead of just calling the tween.

## Normal authoring loop

1. Install dependencies:

```bash
npm install
```

2. Start the editor/preview:

```bash
npm run start
```

3. Edit the active scene file and watch the preview update.
4. When the scene looks correct, run a production build:

```bash
npm run build
```

## Scene authoring pattern

Use refs for anything you plan to animate.

```tsx
import {Rect, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const card = createRef<Rect>();

  view.add(
    <Rect
      ref={card}
      width={400}
      height={220}
      radius={24}
      fill={'#111827'}
      opacity={0}
    />,
  );

  yield* card().opacity(1, 0.8);
  yield* waitFor(0.4);
  yield* all(card().x(120, 0.6), card().rotation(3, 0.6));
});
```

Useful habits in this repo:

- Build the scene tree first with JSX, then animate refs.
- Keep scene constants near the top of the file for code snippets, timings, and positions.
- Prefer `all(...)` for parallel motion and `waitFor(...)` for deliberate pauses.
- Add small helper nodes in `src/nodes/` when you want reusable defaults, such as a language-specific code component.

## Code rendering

Use the modern `Code` node from `@motion-canvas/2d`.

- For syntax highlighting, create a wrapped component with `withDefaults(...)`.
- In this repo, [src/nodes/CppCode.ts](/Users/dominic/CS%20Projects/RecursionExplained/recursively/src/nodes/CppCode.ts) is the C++ helper.
- Use `selection` with helpers such as `lines(...)` to shift emphasis without editing the code itself.

Avoid older examples that use `CodeBlock`.

- `CodeBlock` still exists in Motion Canvas 3.x.
- The docs mark it as deprecated and scheduled for removal in v4.
- New work in this repo should use `Code`.

## Starter template

```tsx
import {Layout, Rect, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, waitFor} from '@motion-canvas/core';

export default makeScene2D(function* (view) {
  const panel = createRef<Rect>();

  view.add(
    <>
      <Rect size={['100%', '100%']} fill={'#0f172a'} />
      <Rect
        ref={panel}
        width={640}
        height={360}
        x={-60}
        opacity={0}
        radius={24}
        fill={'#111827'}
      >
        <Layout layout width={'100%'} height={'100%'} padding={28} />
      </Rect>
    </>,
  );

  yield* all(panel().x(0, 0.8), panel().opacity(1, 0.8));
  yield* waitFor(0.5);
});
```

## Common mistakes

- Forgetting `yield*` when running a tween or helper generator.
- Animating a node you never stored in a ref.
- Reaching for deprecated `CodeBlock` examples instead of `Code`.
- Mixing layout-driven positioning with manual transforms without checking which one should control the final placement.
- Writing code before checking whether the scene tree is actually added to `view`.

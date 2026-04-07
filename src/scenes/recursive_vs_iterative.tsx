import {Code, Layout, Rect, Txt, lines, word, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, ThreadGenerator, waitFor} from '@motion-canvas/core';

import {CppCode} from '../nodes/CppCode';
const codeTransitionTime = 1.0
const iterativeSnippet = `int sum = 0;
for (int i = 0; i <= n; i++) {
  sum += i;
}`;

const recursiveSnippet = `int sum(int n) {
  if (n == 0) {
    return 0;
  }
  return n + sum(n - 1);
}`;

const recursiveDerivationStart = `int sum(int n) {
  if (n == 0) {
    return 0;
  }
  return n + sum(n - 1);
}

sum(n) = n + sum(n - 1)`;

const recursiveUnrollOne = `int sum(int n) {
  if (n == 0) {
    return 0;
  }
  return n + sum(n - 1);
}

sum(n) = n + ((n - 1) + sum((n - 1) - 1))`;

const recursiveUnrollOneEvaluated = `int sum(int n) {
  if (n == 0) {
    return 0;
  }
  return n + sum(n - 1);
}

sum(n)= n + (n - 1) + sum(n - 2)`;

const recursiveUnrollTwo = `int sum(int n) {
  if (n == 0) {
    return 0;
  }
  return n + sum(n - 1);
}

sum(n) = n + (n - 1) + ((n - 2) + sum((n - 2) - 1))`;

const recursiveUnrollTwoEvaluated = `int sum(int n) {
  if (n == 0) {
    return 0;
  }
  return n + sum(n - 1);
}

sum(n) = n + (n - 1) + (n - 2) + sum(n - 3)`;

const recursiveFastForward = `int sum(int n) {
  if (n == 0) {
    return 0;
  }
  return n + sum(n - 1);
}

sum(n) = n + (n - 1) + (n - 2) + ... + 2 + 1 + sum(0)`;

const recursiveBaseCaseReached = `int sum(int n) {
  if (n == 0) {
    return 0;
  }
  return n + sum(n - 1);
}

sum(n) = n + (n - 1) + (n - 2) + ... + 2 + 1 + sum(0)
`

const recursiveBaseCase = `int sum(int n) {
  if (n == 0) {
    return 0;
  }
  return n + sum(n - 1);
}

sum(n) = n + (n - 1) + (n - 2) + ... + 2 + 1 + 0`;

function* unrollRecursion(code: Code): ThreadGenerator {
  yield* waitFor(0.3);

  yield* code.selection([lines(4)], codeTransitionTime);
  yield* waitFor(0.8)

  yield* all(
    code.code(recursiveDerivationStart, 0.75),
    code.selection([lines(4),lines(7)], codeTransitionTime),
  )
  
  yield* waitFor(0.8);

  yield* code.selection([word(7, 12), lines(4)], codeTransitionTime);
  yield* waitFor(0.8);


  yield* code.code(recursiveUnrollOne, 0.85);
  yield* code.selection([word(7, 12), lines(4)], codeTransitionTime);

  yield* waitFor(0.8);

  yield* code.code(recursiveUnrollOneEvaluated, 0.75);
  yield* code.selection([lines(4), word(7, 12)], codeTransitionTime)
  yield* waitFor(0.8);

  yield* code.selection([word(7, 22), lines(4)], codeTransitionTime);
  yield* waitFor(0.8);


  yield* code.code(recursiveUnrollTwo, 0.85);
  yield* code.selection([lines(4), word(7, 22)], codeTransitionTime)
  yield* waitFor(0.8);

  yield* code.code(recursiveUnrollTwoEvaluated, 0.75);
  yield* code.selection([lines(4), word(7, 22)], codeTransitionTime)
  yield* waitFor(0.8);

  yield* code.code(recursiveFastForward, 0.7);
  yield* code.selection([lines(4), lines(7)], codeTransitionTime)
  yield* waitFor(0.8);


  yield* code.code(recursiveBaseCaseReached, 0.7);
  yield* code.selection([lines(1, 3), word(7, 47)], codeTransitionTime);
  yield* waitFor(0.6);

  yield* code.code(recursiveBaseCase, 0.6);
  yield* code.selection([lines(1, 3), lines(7)], codeTransitionTime);
  yield* waitFor(1);
}

export default makeScene2D(function* (view) {
  const iterationCard = createRef<Rect>();
  const recursionCard = createRef<Rect>();
  const iterationCode = createRef<Code>();
  const recursionCode = createRef<Code>();

  const leftX = -430;
  const rightX = 430;
  const entranceOffset = 90;
  const entranceDuration = 0.8;
  const focusDuration = 0.6;
  const recursionSpotlightDuration = 0.9;

  view.add(
    <>
      <Rect size={['100%', '100%']} fill={'#0b1120'} />
      <Rect
        layout 
        padding={80}
        ref={iterationCard}
        width={800}
        height={500}
        x={leftX - entranceOffset}
        opacity={0}
        radius={28}
        fill={'#111827'}
        stroke={'#334155'}
        lineWidth={2}
        shadowColor={'#02061788'}
        shadowBlur={28}
        shadowOffsetY={12}
        alignContent={"start"}
      >
        <Layout layout direction={'column'} gap={22}>
          <Txt
            text={'Iteration'}
            fill={'#e2e8f0'}
            fontFamily={'JetBrains Mono, monospace'}
            fontSize={28}
            fontWeight={700}
          />
          <CppCode
            ref={iterationCode}
            code={iterativeSnippet}
            selection={lines(0, Infinity)}
            fontSize={28}
            lineHeight={36}
          />
        </Layout>
      </Rect>
      <Rect
        layout
        ref={recursionCard}
        width={800}
        height={500}
        x={rightX + entranceOffset}
        opacity={0}
        radius={28}
        fill={'#111827'}
        stroke={'#334155'}
        lineWidth={2}
        shadowColor={'#02061788'}
        shadowBlur={28}
        shadowOffsetY={12}
        padding={80}
        alignContent={"start"}
      >
        <Layout layout direction={'column'} gap={22}>
          <Txt
            text={'Recursion'}
            fill={'#e2e8f0'}
            fontFamily={'JetBrains Mono, monospace'}
            fontSize={28}
            fontWeight={700}
          />
          <CppCode
            ref={recursionCode}
            code={recursiveSnippet}
            selection={lines(0, Infinity)}
            fontSize={28}
            lineHeight={36}
          />
        </Layout>
      </Rect>
    </>,
  );

  yield* all(
    iterationCard().x(leftX, entranceDuration),
    iterationCard().opacity(1, entranceDuration),
  );

  yield* waitFor(0.4);

  yield* all( 
    recursionCard().x(rightX, entranceDuration),
    recursionCard().opacity(1, entranceDuration),
  );

  yield* waitFor(0.5)



  yield* recursionCode().selection(lines(4), focusDuration),

  yield* waitFor(0.8);

  yield* iterationCode().selection(lines(0, 5), focusDuration);

  yield* waitFor(1);

  yield* all(
    iterationCode().selection(lines(0, Infinity), 0.4),
    iterationCard().x(-1500, recursionSpotlightDuration),
    iterationCard().opacity(0, recursionSpotlightDuration),
    recursionCard().x(0, recursionSpotlightDuration),
    recursionCard().width(1180, recursionSpotlightDuration),
    recursionCode().selection(lines(0, Infinity), 0.4),
  );

  yield* waitFor(0.25);

  yield* unrollRecursion(recursionCode());
});

import {Latex, Layout, Rect, Txt, makeScene2D} from '@motion-canvas/2d';
import {all, createRef, createRefArray, waitFor} from '@motion-canvas/core';

const titleTex = String.raw`\text{Correctness}`;
const introTex =
  String.raw`\text{Let }\operatorname{sum}(n)\text{ = the sum of the numbers from 0 to }n\text{.}`;

const examples = [
  String.raw`\operatorname{sum}(0)=0`,
  String.raw`\operatorname{sum}(1)=1`,
  String.raw`\operatorname{sum}(2)=3`,
  String.raw`\operatorname{sum}(3)=6`,
  String.raw`\operatorname{sum}(4)=10`,
  String.raw`\operatorname{sum}(5)=15`,
  String.raw`\operatorname{sum}(6)=21`,
  String.raw`\cdots`,
];

const stepOneEquation =
  String.raw`\operatorname{sum}(n-1)=0+1+2+\cdots+(n-2)+(n-1)`;
const stepTwoEquation =
  String.raw`\begin{aligned}\operatorname{sum}(n)&=0+1+2+\cdots+(n-1)+n\\&=n+\operatorname{sum}(n-1)\end{aligned}`;
const stepThreeEquation = String.raw`\operatorname{sum}(0)=0`;

export default makeScene2D(function* (view) {
  const title = createRef<Latex>();
  const titleUnderline = createRef<Rect>();
  const intro = createRef<Latex>();
  const leftCard = createRef<Rect>();
  const rightCard = createRef<Rect>();
  const exampleRefs = createRefArray<Latex>();
  const stepOneText = createRef<Txt>();
  const stepOneMath = createRef<Latex>();
  const stepTwoText = createRef<Txt>();
  const stepTwoMath = createRef<Latex>();
  const stepThreeText = createRef<Txt>();
  const stepThreeMath = createRef<Latex>();

  view.add(
    <>
      <Rect size={['100%', '100%']} fill={'#0b1120'} />
      <Layout
        layout
        direction={'column'}
        justifyContent={'start'}
        alignItems={'center'}
        gap={36}
      >
        <Layout
          layout
          direction={'column'}
          alignItems={'center'}
          justifyContent={'center'}
          gap={18}
          width={1700}
        >
          <Latex ref={title} tex={titleTex} fill={'#f8fafc'} opacity={0} />
          <Rect
            ref={titleUnderline}
            width={360}
            height={4}
            radius={999}
            fill={'#f8fafc'}
            opacity={0}
          />
          <Latex
            ref={intro}
            tex={introTex}
            fill={'#dbeafe'}
            opacity={0}
            scale={0.95}
          />
        </Layout>

        <Layout
          layout
          direction={'row'}
          width={1700}
          gap={44}
        >
          <Rect
            ref={leftCard}
            width={520}
            height={760}
            radius={28}
            fill={'#0f172a'}
            stroke={'#334155'}
            lineWidth={2}
            opacity={0}
            shadowColor={'#020617aa'}
            shadowBlur={28}
            shadowOffsetY={16}
          >
            <Layout
              layout
              direction={'column'}
              padding={[44, 52]}
              justifyContent={'start'}
              alignItems={'start'}
              gap={30}
            >
              {examples.map((example) => (
                <Latex
                  ref={exampleRefs}
                  tex={example}
                  fill={'#f8fafc'}
                  opacity={0}
                  scale={0.95}
                />
              ))}
            </Layout>
          </Rect>

          <Rect
            ref={rightCard}
            width={1136}
            height={760}
            radius={28}
            fill={'#111827'}
            stroke={'#334155'}
            lineWidth={2}
            opacity={0}
            shadowColor={'#020617aa'}
            shadowBlur={28}
            shadowOffsetY={16}
          >
            <Layout
              layout
              direction={'column'}
              padding={[48, 56]}
              justifyContent={'start'}
              alignItems={'start'}
              gap={42}
            >
                <Txt
                  ref={stepOneText}
                  text={'1. Assume sum(n-1) holds.'}
                  fill={'#f8fafc'}
                  fontSize={38}
                  opacity={0}
                />
                <Latex
                  ref={stepOneMath}
                  tex={String.raw`\operatorname{sum}(n-1)=0+1+2+\cdots+(n-2)+(n-1)`}
                  fill={'#dbeafe'}
                  opacity={0}
                  fontSize={38}

                />
                <Txt
                  ref={stepTwoText}
                  text={'2. Then,'}
                  fill={'#f8fafc'}
                  fontSize={38}
                  width={980}
                  lineHeight={50}
                  opacity={0}
                />
                <Latex
                  ref={stepTwoMath}
                  tex={stepTwoEquation}
                  fill={'#fde68a'}
                  opacity={0}
                  fontSize={38}

                />

                <Txt
                  ref={stepThreeText}
                  text={
                  `3. To terminate this computation, we must have a base case 
                    that is reachable, so sum(0) = 0.`
                  }
                  fill={'#f8fafc'}
                  fontSize={38}
                  width={980}
                  lineHeight={50}
                  opacity={0}
                />
                <Latex
                  ref={stepThreeMath}
                  tex={stepThreeEquation}
                  fill={'#86efac'}
                  opacity={0}
                  fontSize={38}

                />

            </Layout>
          </Rect>
        </Layout>
      </Layout>
    </>,
  );

  yield* all(title().opacity(1, 0.7), titleUnderline().opacity(1, 0.7));
  yield* waitFor(0.5);

  yield* intro().opacity(1, 0.7);
  yield* waitFor(0.5);

  yield* all(leftCard().opacity(1, 0.7), rightCard().opacity(1, 0.7));
  yield* waitFor(0.5);

  for (const example of exampleRefs) {
    yield* example.opacity(1, 0.7);
    yield* waitFor(0.5);
  }

  yield* all(stepOneText().opacity(1, 0.7), stepOneMath().opacity(1, 0.7));
  yield* waitFor(0.5);

  yield* all(
    stepTwoText().opacity(1, 0.7),
    stepTwoMath().opacity(1, 0.7),
  );
  yield* waitFor(0.5);

  yield* all(
    stepThreeText().opacity(1, 0.7),
    stepThreeMath().opacity(1, 0.7),
  );
  yield* waitFor(0.5);
});

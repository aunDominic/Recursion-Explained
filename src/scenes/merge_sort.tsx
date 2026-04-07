import {Latex, Layout, Line, Rect, Txt, makeScene2D, Node, Spline} from '@motion-canvas/2d';
import {all, createRef, createRefArray, waitFor} from '@motion-canvas/core';

const titleTex = String.raw`\text{Recursive Definition of Merge Sort}`;
const introTex =
  String.raw`\text{let }\operatorname{merge\_sort}(\mathit{array})\text{ return the sorted version of }\mathit{array}\text{.}`;

const sortedExamples = [
  String.raw`\operatorname{merge\_sort}([])=[]`,
  String.raw`\operatorname{merge\_sort}([1])=[1]`,
  String.raw`\operatorname{merge\_sort}([3,2,1])=[1,2,3]`,
  String.raw`\operatorname{merge\_sort}([9,1,3,6])=[1,3,6,9]`,
];

const proofSteps = [
  String.raw`\text{1. Consider the two halves of the array.}`,
  String.raw`\text{2. Let }(\mathit{left}, \mathit{right})\text{ be the split array of }\mathit{arr}\text{.}`,
  String.raw`\text{3. Assume that }\operatorname{merge\_sort}(\mathit{left})\text{ and }\operatorname{merge\_sort}(\mathit{right})\text{ hold.}`,
  String.raw`\text{4. }\mathit{right}\text{ is sorted and }\mathit{left}\text{ is sorted.}`,
  String.raw`\text{5. Then we return the merged array of }\mathit{left}\text{ and }\mathit{right}\text{.}`,
];

const leftColor = '#7dd3fc';
const rightColor = '#fbbf24';
const mergeColor = '#86efac';

export default makeScene2D(function* (view) {
  const title = createRef<Latex>();
  const titleUnderline = createRef<Rect>();
  const intro = createRef<Latex>();
  const leftCard = createRef<Rect>();
  const rightCard = createRef<Rect>();
  const leftCardTitle = createRef<Txt>();
  const walkthroughDivider = createRef<Rect>();
  const walkthroughTitle = createRef<Txt>();
  const walkthroughPanel = createRef<Rect>();
  const parentArray = createRef<Layout>();
  const leftBranch = createRef<Line>();
  const rightBranch = createRef<Line>();
  const mergeLeftBranch = createRef<Line>();
  const mergeRightBranch = createRef<Line>();
  const leftArray = createRef<Latex>();
  const rightArray = createRef<Latex>();
  const leftSeparator = createRef<Line>();
  const rightSeparator = createRef<Line>();
  const leftSorted = createRef<Latex>();
  const rightSorted = createRef<Latex>();
  const mergedArray = createRef<Latex>();
  const rightCardTitle = createRef<Latex>();
  const exampleRefs = createRefArray<Latex>();
  const stepRefs = createRefArray<Latex>();

  view.add(
    <>
      <Rect size={['100%', '100%']} fill={'#0b1120'} />
      <Layout
        layout width={'100%'} height={'100%'} direction={'column'}
        justifyContent={'start'} alignItems={'center'} gap={36} padding={[80, 90]}
      >
        <Layout
          layout direction={'column'} alignItems={'center'}
          justifyContent={'center'} gap={18} width={1700}
        >
          <Latex ref={title} tex={titleTex} fill={'#f8fafc'} opacity={0} />
          <Rect
            ref={titleUnderline} width={960} height={4}
            radius={999} fill={'#f8fafc'} opacity={0}
          />
          <Latex
            ref={intro} tex={introTex} fill={'#dbeafe'}
            opacity={0} fontSize={30}
          />
        </Layout>

        <Layout layout direction={'row'} width={1700} gap={44}>
          <Rect
            ref={leftCard} width={750} height={760}
            radius={28} fill={'#0f172a'} stroke={'#334155'} lineWidth={2}
            opacity={0} shadowColor={'#020617aa'} shadowBlur={28} shadowOffsetY={16}
          >
            <Layout
              layout direction={'column'} width={'100%'} height={'100%'}
              padding={[38, 44]} justifyContent={'start'} alignItems={'start'} gap={14}
            >
              <Txt
                ref={leftCardTitle} text={'Sorted Examples'} fill={'#f8fafc'}
                fontFamily={'JetBrains Mono, monospace'} fontSize={34}
                fontWeight={700} opacity={0}
              />
              {sortedExamples.map((example) => (
                <Latex
                  ref={exampleRefs} tex={example} fill={'#f8fafc'}
                  opacity={0} fontSize={30}
                />
              ))}
              <Rect
                ref={walkthroughDivider} width={'100%'} height={2}
                radius={999} fill={'#334155'} opacity={0} marginTop={8}
              />
              <Txt
                ref={walkthroughTitle} text={'Walkthrough: sort [9,1,3,6]'}
                fill={'#cbd5e1'} fontFamily={'JetBrains Mono, monospace'}
                fontSize={26} fontWeight={700} opacity={0}
              />
              <Rect
                ref={walkthroughPanel} width={'100%'} height={600}
                radius={0} fill={'#111827'} stroke={'#1e293b'} lineWidth={2}
                opacity={0} layout direction={'column'} alignItems={'center'} alignContent={'center'}
              >
                <Layout
                  ref={parentArray} layout direction={'row'} gap={0}
                  x={0} y={-126} opacity={0}
                >
                  <Txt
                    text={'['} fill={'#f8fafc'}
                    fontFamily={'JetBrains Mono, monospace'} fontSize={30}
                  />
                  <Txt
                    text={'9,1'} fill={leftColor}
                    fontFamily={'JetBrains Mono, monospace'} fontSize={30} fontWeight={700}
                  />
                  <Txt
                    text={','} fill={'#f8fafc'}
                    fontFamily={'JetBrains Mono, monospace'} fontSize={30}
                  />
                  <Txt
                    text={'3,6'} fill={rightColor}
                    fontFamily={'JetBrains Mono, monospace'} fontSize={30} fontWeight={700}
                  />
                  <Txt
                    text={']'} fill={'#f8fafc'}
                    fontFamily={'JetBrains Mono, monospace'} fontSize={30}
                  />
                </Layout>
                <Layout direction={'row'}>
                  <Line
                    ref={leftBranch} stroke={leftColor} lineWidth={3} opacity={0}
                    points={[
                      [0, 0],
                      [-150, 100],
                    ]}
                    position={[-100, 0]}
                  />
                  <Line
                    ref={rightBranch} points={[
                      [0, 0],
                      [150, 100],
                    ]}
                    stroke={rightColor} lineWidth={3}
                    end={0} opacity={0}
                  />
                </Layout>

                <Layout gap={120}>
                  <Latex
                    ref={leftArray} tex={String.raw`\mathit{left}=[9,1]`}
                    fill={leftColor} x={-126} y={8}
                    opacity={0} fontSize={24}
                  />
                  <Latex
                    ref={rightArray} tex={String.raw`\mathit{right}=[3,6]`}
                    fill={rightColor} x={126} y={8}
                    opacity={0} fontSize={24}
                  />
                </Layout>
                <Layout direction={'row'} gap={310}>
                  <Line
                    points={[
                      [0, 0],
                      [0, 60],
                    ]}
                    position={[-126, 44]} stroke={leftColor} lineWidth={3}
                    end={0} opacity={0} ref={leftSeparator}
                  />
                  <Line
                    ref={rightSeparator} points={[
                      [0, 0],
                      [0, 60],
                    ]}
                    position={[126, 44]} stroke={rightColor} lineWidth={3}
                    end={0} opacity={0}
                  />
                </Layout>

                <Layout direction={'row'} gap={30}>
                  <Latex
                    ref={leftSorted}
                    tex={String.raw`\operatorname{merge\_sort}(\mathit{left})=[1,9]`}
                    fill={leftColor} x={-126} y={88}
                    opacity={0} fontSize={20}
                  />
                  <Latex
                    ref={rightSorted}
                    tex={String.raw`\operatorname{merge\_sort}(\mathit{right})=[3,6]`}
                    fill={rightColor} x={126} y={88}
                    opacity={0} fontSize={20}
                  />
                </Layout>
                <Layout direction={'row'}>
                  <Line
                    ref={mergeLeftBranch} points={[
                      [0, 0],
                      [150, 100],
                    ]}
                    position={[-120, 112]} stroke={mergeColor} lineWidth={3}
                    end={0} opacity={0}
                  />
                  <Line
                    ref={mergeRightBranch} points={[
                      [0, 0],
                      [-150, 100],
                    ]}
                    position={[120, 112]} stroke={mergeColor} lineWidth={3}
                    end={0} opacity={0}
                  />
                </Layout>
                <Latex
                  ref={mergedArray}
                  tex={String.raw`\operatorname{merge}([1,9],[3,6])=[1,3,6,9]`}
                  fill={mergeColor} x={0} y={206} 
                  opacity={0} fontSize={24}
                />
              </Rect>
            </Layout>
          </Rect>

          <Rect
            ref={rightCard} height={760} radius={28}
            fill={'#111827'} stroke={'#334155'} lineWidth={2}
            opacity={0} shadowColor={'#020617aa'} shadowBlur={28} shadowOffsetY={16}
          >
            <Layout
              layout direction={'column'} width={'100%'} height={'100%'}
              padding={[48, 56]} justifyContent={'start'} alignItems={'start'} gap={34}
            >
              <Latex
                ref={rightCardTitle}
                tex={String.raw`\text{Implement }\operatorname{merge\_sort}(\mathit{arr})`}
                fill={'#f8fafc'} opacity={0} fontSize={30}
              />
              {proofSteps.map((step) => (
                <Latex
                  ref={stepRefs} tex={step} fill={'#dbeafe'}
                  opacity={0} fontSize={26}
                />
              ))}
            </Layout>
          </Rect>
        </Layout>
      </Layout>
    </>,
  );

  yield* all(title().opacity(1, 0.7), titleUnderline().opacity(1, 0.7));
  yield* waitFor(0.4);

  yield* intro().opacity(1, 0.7);
  yield* waitFor(0.4);

  yield* all(leftCard().opacity(1, 0.7), rightCard().opacity(1, 0.7));
  yield* waitFor(0.3);

  yield* all(leftCardTitle().opacity(1, 0.5), rightCardTitle().opacity(1, 0.5));
  yield* waitFor(0.3);

  for (const example of exampleRefs) {
    yield* example.opacity(1, 0.55);
    yield* waitFor(0.25);
  }

  yield* all(
    walkthroughDivider().opacity(1, 0.4),
    walkthroughTitle().opacity(1, 0.5),
    walkthroughPanel().opacity(1, 0.5),
  );
  yield* waitFor(0.3);

  yield* parentArray().opacity(1, 0.45);
  yield* waitFor(0.2);

  yield* all(
    leftBranch().opacity(1, 0.1),
    rightBranch().opacity(1, 0.1),
    leftBranch().end(1, 0.45),
    rightBranch().end(1, 0.45),
  );
  yield* all(leftArray().opacity(1, 0.45), rightArray().opacity(1, 0.45));
  yield* waitFor(0.25);

  yield* all(
    leftSeparator().opacity(1, 0.1),
    rightSeparator().opacity(1, 0.1),
    leftSeparator().end(1, 0.35),
    rightSeparator().end(1, 0.35),
    leftSorted().opacity(1, 0.45),
    rightSorted().opacity(1, 0.45),
  );
  yield* waitFor(0.25);

  yield* all(
    mergeLeftBranch().opacity(1, 0.1),
    mergeRightBranch().opacity(1, 0.1),
    mergeLeftBranch().end(1, 0.45),
    mergeRightBranch().end(1, 0.45),
  );
  yield* mergedArray().opacity(1, 0.5);
  yield* waitFor(0.3);

  for (const step of stepRefs) {
    yield* step.opacity(1, 0.55);
    yield* waitFor(0.3);
  }

  yield* waitFor(0.6);
});

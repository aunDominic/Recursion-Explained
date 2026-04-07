import {Code, LezerHighlighter, withDefaults} from '@motion-canvas/2d';
import {parser} from '@lezer/cpp';

const cppHighlighter = new LezerHighlighter(parser);

export const CppCode = withDefaults(Code, {
  highlighter: cppHighlighter,
  fontFamily: 'JetBrains Mono, monospace',
  fontSize: 32,
  lineHeight: 44,
});

/*---
description: jint StringSplitSeparatorConversionTests::AStringSeparatorStillSplitsAndHonoursTheLimit
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([
  'a,b'.split(',', 0), 'a,b'.split(',', '0'), 'a,b'.split(',', -0),
  'a,b,c'.split(',', 2), 'a,b,c'.split(','), 'abc'.split(''), 'abc'.split('', 2)
]), "[[],[],[],[\"a\",\"b\"],[\"a\",\"b\",\"c\"],[\"a\",\"b\",\"c\"],[\"a\",\"b\"]]");

;__ce.end(undefined);

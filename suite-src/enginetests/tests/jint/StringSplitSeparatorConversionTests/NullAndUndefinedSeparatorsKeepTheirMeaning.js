/*---
description: jint StringSplitSeparatorConversionTests::NullAndUndefinedSeparatorsKeepTheirMeaning
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([
  'anullb'.split(null), 'anullb'.split(null, 1), 'anullb'.split(null, 0),
  'abc'.split(undefined), 'abc'.split(undefined, 0), 'abc'.split(undefined, 1)
]), "[[\"a\",\"b\"],[\"a\"],[],[\"abc\"],[],[\"abc\"]]");

;__ce.end(undefined);

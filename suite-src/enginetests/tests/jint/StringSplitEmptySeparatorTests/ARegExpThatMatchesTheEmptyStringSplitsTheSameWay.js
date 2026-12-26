/*---
description: jint StringSplitEmptySeparatorTests::ARegExpThatMatchesTheEmptyStringSplitsTheSameWay
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify('abc'.split(/(?:)/))
;
checkEval(JSON.stringify('abc'.split(/(?:)/, 2)), "[\"a\",\"b\"]");
checkEval(JSON.stringify('abc'.split(new RegExp(''))), "[\"a\",\"b\",\"c\"]");
checkEval('a\u{1F600}b'.split(/(?:)/).length, "4");
checkEval('a\u{1F600}b'.split(/(?:)/u).length, "3");

;__ce.end(undefined);

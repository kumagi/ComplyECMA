/*---
description: jint RegExpEngineRegressionTests::SplitFollowsTheSpecificationsMatcherLoop
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify('a,b,,c'.split(/,/))
;
checkEval(JSON.stringify('abc'.split(/(?:)/)), "[\"a\",\"b\",\"c\"]");
checkEval(JSON.stringify('\u{1F600}x'.split(/(?:)/u)), "[\"\ud83d\ude00\",\"x\"]");
checkEval(JSON.stringify('A<B>bold</B>and<CODE>coded</CODE>'.split(/<(\/)?([^<>]+)>/)), "[\"A\",null,\"B\",\"bold\",\"/\",\"B\",\"and\",null,\"CODE\",\"coded\",\"/\",\"CODE\",\"\"]");
checkEval(JSON.stringify('test'.split(/(?:)/, 2)), "[\"t\",\"e\"]");

;__ce.end(undefined);

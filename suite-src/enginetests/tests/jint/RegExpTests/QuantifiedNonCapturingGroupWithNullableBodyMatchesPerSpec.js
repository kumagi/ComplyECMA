/*---
description: jint RegExpTests::QuantifiedNonCapturingGroupWithNullableBodyMatchesPerSpec
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/(?:a*|b)*/.exec('aaabbb')[0]
;
checkEval(/(?:|a)*/.exec('aaa')[0], "aaa");
checkEval(/(?:a||b)*/.exec('aabb')[0], "aabb");
checkEval(/(?:^|a)+/m.exec('abc')[0], "a");
checkEval(/(?:a??)*/.exec('aaa')[0], "aaa");
checkEval(/(?:\b|a)*/.exec('aaa')[0], "aaa");
checkEval('aaa'.replace(/(?:|a)*/g, 'X'), "XX");

;__ce.end(undefined);

/*---
description: jint RegExpTests::GlobalMatchOverASubjectCarryingATriggerStaysCorrectForEveryMatch
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var kelvin = String.fromCharCode(0x212A);
var re = /[a-z]+/gi;
var withTrigger = 'ab' + kelvin + 'cd';
var first = withTrigger.match(re);
var second = 'abcd'.match(re);
var third = withTrigger.match(re);
checkEval(JSON.stringify([first, second, third]), "[[\"ab\",\"cd\"],[\"abcd\"],[\"ab\",\"cd\"]]");

;__ce.end(undefined);

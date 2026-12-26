/*---
description: jint StringTests::MatchAllReadsAPatternWithoutMatchAllAsAString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var pattern = {
  get [Symbol.match]() { log.push('@@match'); return true; },
  get flags() { log.push('flags'); return 'g'; },
  get source() { log.push('source'); return 'c'; },
  get [Symbol.matchAll]() { log.push('@@matchAll'); },
  toString() { log.push('pattern'); return 'b'; }
};
var matches = Array.from(String.prototype.matchAll.call({ toString() { log.push('this'); return 'abc'; } }, pattern), String);
log.join() + ' ' + matches.join();
;
var regExp = /b/g;
regExp[Symbol.matchAll] = undefined;
checkEval(Array.from('ab/b/g'.matchAll(regExp), String).join(), "/b/g");

;__ce.end(undefined);

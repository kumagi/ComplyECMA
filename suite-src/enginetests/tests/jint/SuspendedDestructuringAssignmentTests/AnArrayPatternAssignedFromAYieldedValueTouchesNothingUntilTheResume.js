/*---
description: jint SuspendedDestructuringAssignmentTests::AnArrayPatternAssignedFromAYieldedValueTouchesNothingUntilTheResume
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var b = 'untouched';
function* g() {
  log.push('pre');
  [b] = yield [9];
  log.push('post');
  return b;
}
var it = g();
it.next();
var mid = 'b=' + String(b);
var res = it.next([6]);
checkEval(mid + ' | ' + String(res.value) + ' b=' + String(b) + '|' + log.join(','), "b=untouched | 6 b=6|pre,post");

;__ce.end(undefined);

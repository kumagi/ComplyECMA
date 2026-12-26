/*---
description: jint SuspendedDestructuringAssignmentTests::AnObjectPatternAssignedFromAYieldedValueTouchesNothingUntilTheResume
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var seen = [];
var src = { get a() { seen.push('get'); return 1; } };
var a = 'untouched';
function* g() {
  log.push('pre');
  ({ a } = yield src);
  log.push('post');
  return a;
}
var it = g();
var first = it.next();
var mid = 'yielded=' + String(first.value === src) + ' a=' + String(a) + ' seen=' + seen.join(',');
var res = it.next({ a: 5 });
checkEval(mid + ' | ' + String(res.value) + ' a=' + String(a) + ' seen=' + seen.join(',') + '|' + log.join(','), "yielded=true a=untouched seen= | 5 a=5 seen=|pre,post");

;__ce.end(undefined);

/*---
description: jint ScopePathTests::ReadsThroughDifferentDefinitionsDoNotShareAPath
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make(kind) {
  if (kind) { return function (v) { return () => v + 'A'; }; }
  return function (w) { const v = 'shadow'; return () => v + 'B'; };
}
const reader = (fn, arg) => fn(arg)();
checkEval(reader(make(true), '1') + reader(make(false), '2') + reader(make(true), '3'), "1AshadowB3A");

;__ce.end(undefined);

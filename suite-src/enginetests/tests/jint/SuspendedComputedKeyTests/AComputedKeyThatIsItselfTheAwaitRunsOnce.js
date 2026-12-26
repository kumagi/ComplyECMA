/*---
description: jint SuspendedComputedKeyTests::AComputedKeyThatIsItselfTheAwaitRunsOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var calls = 0;\nfunction g() { calls++; return Promise.resolve('k'); }\n(async function () {\n  var r = { [await g()]: 1 };\n  return calls + '|' + JSON.stringify(r);\n})();").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "1|{\"k\":1}");

;__ce.end(undefined, $DONE);

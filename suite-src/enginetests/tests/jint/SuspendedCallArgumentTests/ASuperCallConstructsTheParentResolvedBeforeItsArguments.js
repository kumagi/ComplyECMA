/*---
description: jint SuspendedCallArgumentTests::ASuperCallConstructsTheParentResolvedBeforeItsArguments
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var log = [];\nclass P { constructor() { log.push('P'); } }\nclass R { constructor() { log.push('R'); } }\nvar done;\nclass Q extends P {\n  constructor() {\n    done = (async () => { super((Object.setPrototypeOf(Q, R), await 1)); })();\n    return {};\n  }\n}\nnew Q();\ndone.then(function () { return log.join(','); }, function (e) { return log.join(',') + ' threw ' + e.name; });").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "P");

;__ce.end(undefined, $DONE);

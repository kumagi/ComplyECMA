/*---
description: jint SuspendedCallArgumentTests::ASuperCallInAnAsyncArrowConstructsOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var log = [];\nclass P { constructor(...a) { log.push('P(' + a + ')'); } }\nvar done;\nclass Q extends P {\n  constructor() {\n    done = (async () => { super(log.push('arg'), await 'x'); log.push('this=' + (this instanceof Q)); })();\n    return {};\n  }\n}\nnew Q();\ndone.then(function () { return log.join(','); }, function (e) { return log.join(',') + ' threw ' + e.name; });").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "arg,P(1,x),this=true");

;__ce.end(undefined, $DONE);

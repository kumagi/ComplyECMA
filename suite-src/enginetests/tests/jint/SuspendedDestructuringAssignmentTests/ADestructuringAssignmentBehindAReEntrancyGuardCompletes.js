/*---
description: jint SuspendedDestructuringAssignmentTests::ADestructuringAssignmentBehindAReEntrancyGuardCompletes
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("var log = [];\nvar s = { started: false };\nvar a = null;\nasync function m() {\n    if (s.started) { log.push('guard'); return; }\n    s.started = true;\n    log.push('pre');\n    ({ a } = await Promise.resolve({ a: 1 }));\n    log.push('post');\n}\nm().then(function () { return 'a=' + String(a) + ' log=' + log.join(','); });").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "a=1 log=pre,post");

;__ce.end(undefined, $DONE);

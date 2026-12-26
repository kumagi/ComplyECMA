/*---
description: jint RegExpEngineRegressionTests::AReplacerSeesUndefinedForAGroupThatDidNotParticipate
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var seen = []; 'x'.replace(/x(.)?/g, function (m, g) { seen.push(g === undefined); }); seen.join()
;
var seen = []; 'x'.replace(/x(.)?/, function (m, g) { seen.push(g === undefined); }); checkEval(seen.join(), "true");
checkEval('ab'.replace(/(a)(c)?/, '[$1|$2]'), "[a|]b");

;__ce.end(undefined);

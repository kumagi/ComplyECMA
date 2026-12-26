/*---
description: jint StringTests::SubstitutionClampsAMatchIndexTheExecLiedAbout
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var evil = new RegExp();
;
evil.exec = () => ({ 0: "x", length: 1, index: 1e300 });
;
checkEval('abc'.replace(evil, "[$`]"), "abc[abc]");
checkEval('abc'.replace(evil, "[$']"), "abc[]");
evil.exec = () => ({ 0: "x", length: 1, index: -5 });
;
checkEval('abc'.replace(evil, "[$`]"), "[]bc");
checkEval('abc'.replace(evil, "[$']"), "[bc]bc");
evil.exec = () => ({ 0: "x", length: 1, index: NaN });
;
checkEval('abc'.replace(evil, "[$`|$']"), "[|bc]bc");

;__ce.end(undefined);

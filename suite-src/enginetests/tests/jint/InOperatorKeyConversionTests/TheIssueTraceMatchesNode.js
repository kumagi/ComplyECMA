/*---
description: jint InOperatorKeyConversionTests::TheIssueTraceMatchesNode
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0;
var key = { toString() { n++; return "foo"; } };
key in [];
key in {};
checkEval("toString calls: " + n, "toString calls: 2");

;__ce.end(undefined);

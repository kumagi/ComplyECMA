/*---
description: jint ArrayPatternIteratorFirstTests::TheIssueReproMatchesNode
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var h = {};
["get", "getOwnPropertyDescriptor", "has"].forEach(function (t) {
  h[t] = function (o, k) { log.push(t + " " + String(k)); return Reflect[t].apply(null, arguments); };
});
var p = new Proxy([1, 2], h);
var [a] = p;
checkEval(a + " | " + log.join(", "), "1 | get Symbol(Symbol.iterator), get length, get 0");

;__ce.end(undefined);

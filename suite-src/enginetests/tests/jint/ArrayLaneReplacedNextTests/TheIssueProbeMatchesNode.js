/*---
description: jint ArrayLaneReplacedNextTests::TheIssueProbeMatchesNode
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const proto = Object.getPrototypeOf([][Symbol.iterator]());
proto.next = () => ({ done: true, value: undefined });
const arr = [1, 2];
const f = (...a) => a;
var [x] = arr;
checkEval(JSON.stringify([[...arr], f(), f(...arr), x ?? null]), "[[],[],[],null]");

;__ce.end(undefined);

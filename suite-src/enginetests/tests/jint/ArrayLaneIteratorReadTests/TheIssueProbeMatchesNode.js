/*---
description: jint ArrayLaneIteratorReadTests::TheIssueProbeMatchesNode
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reads = 0;
const arr = [1, 2];
const values = arr[Symbol.iterator];
Object.defineProperty(arr, Symbol.iterator, { get() { reads++; return values; } });
[...arr];
checkEval(reads, "1");

;__ce.end(undefined);

/*---
description: jint SetSameValueZeroTests::OrdinaryValuesAreUnaffected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([1, 2]); s.delete(1); s.size
;
var s = new Set([1, 2]); checkEval(s.delete(3), "false");
var s = new Set(['a', 'b']); s.delete('a'); checkEval([...s].join(','), "b");
checkEval(new Set([1, 2]).difference(new Set([2])).has(1), "true");
var o = {}; var s = new Set([o]); s.delete(o); checkEval(s.size, "0");

;__ce.end(undefined);

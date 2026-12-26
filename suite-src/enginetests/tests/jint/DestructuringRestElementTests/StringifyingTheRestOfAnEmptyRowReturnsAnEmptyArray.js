/*---
description: jint DestructuringRestElementTests::StringifyingTheRestOfAnEmptyRowReturnsAnEmptyArray
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(row) { const [first, ...rest] = row; return JSON.stringify(rest); } checkEval(f([]), "[]");

;__ce.end(undefined);

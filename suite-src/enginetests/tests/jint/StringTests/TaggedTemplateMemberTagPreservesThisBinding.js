/*---
description: jint StringTests::TaggedTemplateMemberTagPreservesThisBinding
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var obj = { mul: 3, tag: function (strings, v) { return strings[0] + (v * this.mul) + strings[1]; } };
obj.tag`x ${2} y`;
;
checkEval(obj['tag']`x ${4} y`, "x 12 y");
class A { tag(strings, v) { return this.name + ':' + strings[0] + v; } }
class B extends A { constructor() { super(); this.name = 'b'; } m() { return super.tag`q${1}`; } }
checkEval(new B().m(), "b:q1");
var box = { tag: function (strings) { return this === box; } };
var wr; with (box) { wr = tag`x`; }
checkEval(wr, "true");
function gt() { return this === globalThis; }
checkEval(gt`x`, "true");

;__ce.end(undefined);

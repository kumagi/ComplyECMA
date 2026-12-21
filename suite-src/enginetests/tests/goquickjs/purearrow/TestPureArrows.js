/*---
description: go-quickjs TestPureArrows
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r = []
		  r.push([3, 1, 2].sort((x, y) => x - y).join(""), [1, 2, 3].map(x => x * 2).join(""),
		    [1, 2, 3, 4].filter(x => x % 2 == 0).join(""), [1, 2, 3].reduce((p, c) => p + c, 0),
		    [{ id: 1 }, { id: 2 }].find(o => o.id === 2).id, [1, 2].some(x => x > 1), [1, 2].every(x => x > 1))
		  var s = 0; [1, 2, 3].forEach(x => { s += x }); r.push(s)
		  checkEval(r.join(), "123,246,24,6,2,true,false,6");
});

testCase(1, function () {
var o = { k: -1, sortDesc(a) { return a.sort((x, y) => this.k * (x - y)) },
		    nested(a) { return a.map(x => (() => this.k * x)()) }, withArg(a) { return a.map(x => this === o, { other: 1 }) } }
		  ;checkEval([o.sortDesc([1, 3, 2]).join(""), o.nested([1, 2]).join(), o.withArg([1]).join()].join(" "), "321 -1,-2 true");
});

testCase(2, function () {
function f() { "use strict"; return [1, 2].map(x => typeof this) } checkEval([f.call(5).join(), f.call("s").join()].join(" "), "number,number string,string");
});

testCase(4, function () {
function f() { return [1, 2].map(x => arguments.length + x) } checkEval(f(7, 8, 9).join(), "4,5");
});

testCase(5, function () {
var n = 0; [{}, {}].forEach(o => { n += (o.x === undefined) ? 1 : 0 }); checkEval([5, 6].map(Math.floor).join() + n, "5,62");
});

;__ce.end(undefined);

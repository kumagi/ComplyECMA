/*---
description: go-quickjs TestIteratorHelpers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([1,2,3].values().map(x => x * 2).toArray().join(","), "2,4,6");
});

testCase(1, function () {
checkEval([1,2,3,4].values().filter(x => x % 2 === 0).toArray().join(","), "2,4");
});

testCase(2, function () {
checkEval([1,2,3,4,5].values().take(2).toArray().join(","), "1,2");
});

testCase(3, function () {
checkEval([1,2,3,4,5].values().drop(2).toArray().join(","), "3,4,5");
});

testCase(4, function () {
checkEval([[1,2],[3]].values().flatMap(x => x).toArray().join(","), "1,2,3");
});

testCase(5, function () {
checkEval(String([1,2,3].values().reduce((a, b) => a + b)), "6");
});

testCase(6, function () {
checkEval(String([1,2,3].values().reduce((a, b) => a + b, 10)), "16");
});

testCase(7, function () {
checkEval(String([1,2,3].values().some(x => x > 2)), "true");
});

testCase(8, function () {
checkEval(String([1,2,3].values().every(x => x > 0)), "true");
});

testCase(9, function () {
checkEval(String([1,2,3].values().find(x => x > 1)), "2");
});

testCase(10, function () {
var out = []; [1,2].values().forEach(x => out.push(x)); checkEval(out.join(","), "1,2");
});

testCase(11, function () {
checkEval([10,20].values().map((x, i) => i + ":" + x).toArray().join(","), "0:10,1:20");
});

testCase(12, function () {
function* nat() { let i = 0; while (true) yield i++; }
		  checkEval(nat().take(5).toArray().join(","), "0,1,2,3,4");
});

testCase(13, function () {
function* nat() { let i = 0; while (true) yield i++; }
		  checkEval(nat().map(x => x * x).filter(x => x % 2 === 0).take(3).toArray().join(","), "0,4,16");
});

testCase(14, function () {
var closed = false;
		  function* g() { try { yield 1; yield 2; } finally { closed = true; } }
		  g().take(1).toArray(); checkEval(String(closed), "true");
});

testCase(15, function () {
var closed = false;
		  function* g() { try { yield 1; } finally { closed = true; } }
		  try { g().map(() => { throw new Error("x"); }).toArray(); } catch (e) {}
		  checkEval(String(closed), "true");
});

testCase(16, function () {
checkEval(Iterator.from([1,2,3]).toArray().join(","), "1,2,3");
});

testCase(17, function () {
checkEval(Iterator.from("ab").toArray().join(","), "a,b");
});

testCase(18, function () {
var it = {i: 0, next() { return this.i < 3 ? {value: this.i++, done: false} : {done: true}; }};
		  checkEval(Iterator.from(it).map(x => x * 2).toArray().join(","), "0,2,4");
});

testCase(19, function () {
checkEval(Object.prototype.toString.call([].values().map(x => x)), "[object Iterator Helper]");
});

testCase(20, function () {
checkEval(String([].values() instanceof Iterator), "true");
});

testCase(21, function () {
checkEval(String([1,2,3].values().take(Infinity).toArray().length), "3");
});

testCase(22, function () {
checkEval([Iterator.prototype.map.length, Iterator.prototype.reduce.length,
		   Iterator.prototype.toArray.length].join(","), "1,1,0");
});

testCase(23, function () {
checkEval([new Set([1,2])].values().flatMap(x => x).toArray().join(","), "1,2");
});

testCase(24, function () {
class C extends Iterator {
		    #i = 0;
		    next() { return this.#i < 3 ? {value: this.#i++, done: false} : {done: true}; }
		  }
		  checkEval(new C().map(x => x * 2).toArray().join(","), "0,2,4");
});

;__ce.end(undefined);

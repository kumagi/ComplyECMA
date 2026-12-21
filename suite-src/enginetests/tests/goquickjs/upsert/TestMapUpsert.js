/*---
description: go-quickjs TestMapUpsert
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var m = new Map([[1, "a"]]); checkEval([m.getOrInsert(1, "b"), m.getOrInsert(2, "c"), [...m].join(";")].join("|"), "a|c|1,a;2,c");
});

testCase(1, function () {
var m = new Map(); m.getOrInsert(-0, 1); checkEval(String(Object.is([...m.keys()][0], 0)), "true");
});

testCase(2, function () {
var m = new Map(); var k; m.getOrInsertComputed(-0, x => { k = x; return 1 }); checkEval(String(Object.is(k, 0)), "true");
});

testCase(3, function () {
var m = new Map([[1, "a"]]); var n = 0; checkEval([m.getOrInsertComputed(1, () => { n++ }), n].join(), "a,0");
});

testCase(4, function () {
var m = new Map(); m.getOrInsertComputed("x", () => { m.set("y", 1); m.set("x", 0); return 3 });
		  checkEval([...m].join(";"), "y,1;x,3");
});

testCase(5, function () {
checkEval((0, eval)("try { new Map().getOrInsertComputed(1, 2) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("try { Map.prototype.getOrInsert.call(new WeakMap(), {}, 1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
var w = new WeakMap(), k = {}; checkEval([w.getOrInsert(k, 1), w.getOrInsert(k, 2), w.get(k)].join(), "1,1,1");
});

testCase(8, function () {
var w = new WeakMap(), k = Symbol(); checkEval(w.getOrInsertComputed(k, x => typeof x), "symbol");
});

testCase(9, function () {
checkEval((0, eval)("var n = 0; try { new WeakMap().getOrInsertComputed(1, () => n++) } catch (e) { e.constructor.name + n }"), "TypeError0");
});

testCase(10, function () {
checkEval((0, eval)("try { new WeakMap().getOrInsertComputed({}, 1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(11, function () {
checkEval((0, eval)("try { new WeakMap().getOrInsert(Symbol.for(\"r\"), 1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(12, function () {
checkEval([Map.prototype.getOrInsert.length, Map.prototype.getOrInsertComputed.length,
		   WeakMap.prototype.getOrInsert.length, WeakMap.prototype.getOrInsertComputed.length].join(), "2,2,2,2");
});

;__ce.end(undefined);

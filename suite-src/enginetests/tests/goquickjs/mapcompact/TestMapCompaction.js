/*---
description: go-quickjs TestMapCompaction
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var m = new Map(); for (var i = 0; i < 100; i++) m.set(i, i)
		  var it = m.keys(), seen = []
		  for (var i = 0; i < 10; i++) seen.push(it.next().value)
		  for (var i = 0; i < 90; i++) m.delete(i)
		  for (var i = 100; i < 105; i++) m.set(i, i)
		  for (var x of it) seen.push(x)
		  checkEval(seen.join(), "0,1,2,3,4,5,6,7,8,9,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104");
});

testCase(1, function () {
var m = new Map(), seen = []
		  for (var i = 0; i < 64; i++) m.set(i, i)
		  var it = m.values(); seen.push(it.next().value)
		  for (var round = 0; round < 5; round++) {
		    for (var i = 0; i < 64; i++) m.delete(round * 64 + i)
		    for (var i = 0; i < 64; i++) m.set((round + 1) * 64 + i, i)
		  }
		  var rest = [...it];
		  checkEval([seen[0], rest.length, rest[0], rest[63], m.size].join(), "0,64,0,63,64");
});

testCase(2, function () {
var m = new Map([[1, 1], [2, 2], [3, 3]])
		  for (var i = 10; i < 50; i++) m.set(i, i)
		  var it = m.keys(); it.next(); it.next()
		  for (var i = 2; i < 50; i++) m.delete(i)
		  m.set("x", 0);
		  checkEval([...it].join(), "x");
});

testCase(3, function () {
var m = new Map(); for (var i = 0; i < 100; i++) m.set(i, i)
		  var seen = []
		  m.forEach(function (v, k) {
		    seen.push(k)
		    if (k === 5) { for (var i = 6; i < 95; i++) m.delete(i); m.set("x", 0) }
		  })
		  checkEval(seen.join(), "0,1,2,3,4,5,95,96,97,98,99,x");
});

testCase(4, function () {
var s = new Set(); for (var i = 0; i < 100; i++) s.add(i)
		  var seen = []
		  s.forEach(function (v) {
		    seen.push(v)
		    if (v === 0) for (var i = 1; i < 98; i++) s.delete(i)
		  })
		  checkEval(seen.join(), "0,98,99");
});

testCase(5, function () {
var s = new Set(); for (var i = 0; i < 100; i++) s.add(i)
		  var asked = []
		  var other = { size: 1000, has: function (v) {
		    asked.push(v)
		    if (v === 0) for (var i = 1; i < 99; i++) s.delete(i)
		    return true }, keys: function () { return [][Symbol.iterator]() } };
		  checkEval([s.isSubsetOf(other), asked.join()].join(" "), "true 0,99");
});

testCase(6, function () {
var m = new Map(); for (var i = 0; i < 100; i++) m.set(i, i)
		  var it = m.entries(); it.next()
		  m.clear(); m.set("a", 1); m.set("b", 2);
		  checkEval([...it].map(function (e) { return e.join(":") }).join(), "a:1,b:2");
});

testCase(7, function () {
var m = new Map([[1, 1]]), it = m.keys(); it.next(); it.next()
		  for (var i = 0; i < 40; i++) { m.set(i + 10, i); m.delete(i + 10) }
		  m.set(2, 2)
		  checkEval(it.next().done, "true");
});

testCase(8, function () {
var m = new Map()
		  for (var i = 0; i < 10000; i++) { m.set(i, i); if (m.size > 3) m.delete(m.keys().next().value) }
		  ;checkEval([m.size, [...m.keys()].join()].join(" "), "3 9997,9998,9999");
});

testCase(9, function () {
var m = new Map(), big = 2n ** 80n
		  for (var i = 0; i < 300; i++) { m.set("k" + i, i); m.set(BigInt(i) * big, i); m.set(i + 0.5, i) }
		  for (var i = 0; i < 300; i += 2) { m.delete("k" + i); m.delete(BigInt(i) * big); m.delete(i + 0.5) }
		  var built = "k"; built += 299;
		  checkEval([m.size, m.get(built), m.get(299n * 2n ** 80n), m.get(299.5), m.has("k298"), m.has(298n * big)].join(), "450,299,299,299,false,false");
});

testCase(10, function () {
var m = new Map([[NaN, "n"], [-0, "z"]])
		  for (var i = 1; i < 200; i++) m.set(i, i)
		  for (var i = 1; i < 200; i++) m.delete(i);
		  checkEval([m.size, m.get(0 / 0), m.get(0), Object.is([...m.keys()][1], 0)].join(), "2,n,z,true");
});

;__ce.end(undefined);

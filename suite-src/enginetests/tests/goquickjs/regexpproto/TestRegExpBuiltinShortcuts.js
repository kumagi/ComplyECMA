/*---
description: go-quickjs TestRegExpBuiltinShortcuts
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0, r = /a/g; r.lastIndex = {valueOf() { n++; return 2 }};
		  var m = r.exec("aaaa"); checkEval([m.index, r.lastIndex, n].join(), "2,3,1");
});

testCase(1, function () {
var r = /a/g; r.lastIndex = 1e20; checkEval([r.test("aaa"), r.lastIndex].join(), "false,0");
});

testCase(2, function () {
var r = /b/y; r.lastIndex = 1; checkEval([r.test("abc"), r.lastIndex, r.test("abc"), r.lastIndex].join(), "true,2,false,0");
});

testCase(3, function () {
var r = /a/g; r.foo = 1; r.lastIndex = 1; checkEval([r.exec("aba").index, r.lastIndex].join(), "2,3");
});

testCase(4, function () {
var r = /a/; Object.freeze(r); checkEval(r.exec("bab")[0], "a");
});

testCase(5, function () {
var errs = [];
		  for (var f of [r => r.exec("bab"), r => "aa".match(r), r => "aa".replace(r, "b")]) {
		    var r = /a/g; Object.freeze(r);
		    try { f(r) } catch (e) { errs.push(e.constructor.name) }
		  }
		  var r = /x/y; Object.defineProperty(r, "lastIndex", {writable: false});
		  try { r.test("bab") } catch (e) { errs.push(e.constructor.name) }
		  checkEval(errs.join(), "TypeError,TypeError,TypeError,TypeError");
});

testCase(6, function () {
var r = /a(b)?/g; r.lastIndex = 5;
		  checkEval(JSON.stringify(["xabaab".match(r), r.lastIndex, RegExp.lastMatch, RegExp.$1]), "[[\"ab\",\"a\",\"ab\"],0,\"ab\",\"b\"]");
});

testCase(7, function () {
var r = /z/g; r.lastIndex = 3; checkEval(JSON.stringify(["abc".match(r), r.lastIndex]), "[null,0]");
});

testCase(8, function () {
checkEval("\u{1F600}a\u{1F600}".match(/(?:)/gu).length + "," + "\u{1F600}a\u{1F600}".match(/(?:)/g).length, "4,6");
});

testCase(9, function () {
checkEval("a1b2".match(/(?<d>\d)/g).join(), "1,2");
});

testCase(10, function () {
var r = /a/g; r.compile("b", "g"); checkEval("abab".match(r).join(), "b,b");
});

testCase(11, function () {
var save = RegExp.prototype.exec, n = 0;
		  RegExp.prototype.exec = function (s) { n++; return save.call(this, s) };
		  var m = "aXa".match(/a/g); RegExp.prototype.exec = save; checkEval(m.join() + "," + n, "a,a,3");
});

testCase(12, function () {
var n = 0, d = Object.getOwnPropertyDescriptor(RegExp.prototype, "global");
		  Object.defineProperty(RegExp.prototype, "global", {get() { n++; return d.get.call(this) }, configurable: true});
		  var m = "aa".match(/a/g); checkEval(m.join() + "," + n, "a,a,1");
});

testCase(13, function () {
var r = /a/g; r.lastIndex = 2; checkEval(["banana".replace(r, "o"), r.lastIndex].join(), "bonono,0");
});

testCase(14, function () {
var r = /a/; r.lastIndex = 2; checkEval(["banana".replace(r, "o"), r.lastIndex, RegExp.leftContext].join(), "bonana,2,b");
});

testCase(15, function () {
checkEval(JSON.stringify(["a1b22c".split(/(\d)+/), RegExp.lastMatch, RegExp.$1, RegExp.rightContext]), "[[\"a\",\"1\",\"b\",\"2\",\"c\"],\"22\",\"2\",\"c\"]");
});

testCase(16, function () {
checkEval(JSON.stringify(["a,b,c,d".split(/,/, 2), "a,b".split(/,/, 0), "a,b".split(/,/, -1), "a,b".split(/,/, 2.7)]), "[[\"a\",\"b\"],[],[\"a\",\"b\"],[\"a\",\"b\"]]");
});

testCase(17, function () {
checkEval(JSON.stringify(["".split(/x/), "".split(/(?:)/)]), "[[\"\"],[]]");
});

testCase(18, function () {
var r = /,/g; r.lastIndex = 3; "a,b".split(r); checkEval(r.lastIndex, "3");
});

testCase(19, function () {
checkEval(JSON.stringify(["a,b,c".split(/,/y), "a,b,c".split(/b/y)]), "[[\"a\",\"b\",\"c\"],[\"a,\",\",c\"]]");
});

testCase(20, function () {
checkEval("\u{1F600}\u{1F600}".split(/(?:)/u).length, "2");
});

testCase(21, function () {
var r = /a/; r.compile(","); checkEval("1,2".split(r).join("|"), "1|2");
});

testCase(22, function () {
class R extends RegExp {} var r = new R(","); Object.setPrototypeOf(r, RegExp.prototype);
		  /q(w)/.exec("qw"); checkEval("x,y".split(r).join() + "|" + RegExp.lastMatch, "x,y|,");
});

testCase(23, function () {
var n = 0, d = Object.getOwnPropertyDescriptor(RegExp, Symbol.species);
		  Object.defineProperty(RegExp, Symbol.species, {get() { n++; return RegExp }, configurable: true});
		  var p = "a,b".split(/,/); Object.defineProperty(RegExp, Symbol.species, d); checkEval(p.join() + "," + n, "a,b,1");
});

testCase(24, function () {
var n = 0, save = RegExp.prototype.constructor;
		  RegExp.prototype.constructor = function () {};
		  RegExp.prototype.constructor[Symbol.species] = function (p, f) { n++; return new RegExp(p, f) };
		  var p = "a,b".split(/,/); RegExp.prototype.constructor = save; checkEval(p.join() + "," + n, "a,b,1");
});

testCase(25, function () {
var n = 0, d = Object.getOwnPropertyDescriptor(RegExp.prototype, Symbol.match);
		  Object.defineProperty(RegExp.prototype, Symbol.match, {get() { n++; return d.value }, configurable: true});
		  var p = "a,b".split(/,/); Object.defineProperty(RegExp.prototype, Symbol.match, d); checkEval(p.join() + "," + n, "a,b,1");
});

testCase(26, function () {
var save = RegExp.prototype.exec, n = 0;
		  var lim = {valueOf() { RegExp.prototype.exec = function (s) { n++; return save.call(this, s) }; return 9 }};
		  var p = "a,b".split(/,/, lim); RegExp.prototype.exec = save; checkEval(p.join() + "," + n, "a,b,3");
});

;__ce.end(undefined);

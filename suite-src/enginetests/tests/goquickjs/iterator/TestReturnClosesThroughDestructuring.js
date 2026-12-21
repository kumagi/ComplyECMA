/*---
description: go-quickjs TestReturnClosesThroughDestructuring
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var closed = 0
		  var it = {next() { return {done: false, value: undefined} },
		            return() { closed++; return {} }}
		  var able = {[Symbol.iterator]() { return it }}
		  function* g() { var a; [a = yield] = able }
		  var i = g(); i.next()
		  var r = i.return(9)
		  checkEval(closed + "," + r.value + "," + r.done, "1,9,true");
});

testCase(1, function () {
var closed = 0
		  var it = {next() { return {done: false, value: undefined} },
		            return() { closed++; return null }}
		  var able = {[Symbol.iterator]() { return it }}
		  function* g() { var a; [a = yield] = able }
		  var i = g(); i.next()
		  var caught = "none"
		  try { i.return(9) } catch (e) { caught = e.constructor.name }
		  checkEval(closed + "," + caught, "1,TypeError");
});

testCase(2, function () {
var log = []
		  var it = {next() { return {done: false, value: undefined} },
		            return() { return null }}
		  var able = {[Symbol.iterator]() { return it }}
		  function* g() { try { var a; [a = yield] = able } finally { log.push("f") } }
		  var i = g(); i.next()
		  var caught = "none"
		  try { i.return(9) } catch (e) { caught = e.constructor.name }
		  checkEval(log.join() + "," + caught, "f,TypeError");
});

testCase(3, function () {
checkEval((0, eval)("var it = {next() { return {done: false, value: undefined} },\n\t\t            return() { return null }}\n\t\t  var able = {[Symbol.iterator]() { return it }}\n\t\t  function* g() { var a; [a = yield] = able }\n\t\t  var i = g(); i.next()\n\t\t  try { i.throw(new RangeError()) } catch (e) { e.constructor.name }"), "RangeError");
});

;__ce.end(undefined);

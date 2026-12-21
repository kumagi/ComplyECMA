/*---
description: go-quickjs TestNativeConstructorPrototypeLookup
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		function reads(C, args) {
			var n = 0
			var nt = function () {}.bind()
			Object.defineProperty(nt, "prototype", {get: function () { n++; return {} }})
			try { Reflect.construct(C, args || [], nt) } catch (e) { return "threw " + n }
			return String(n)
		}
	checkEval(reads(Map), "1");
});

testCase(1, function () {

		function reads(C, args) {
			var n = 0
			var nt = function () {}.bind()
			Object.defineProperty(nt, "prototype", {get: function () { n++; return {} }})
			try { Reflect.construct(C, args || [], nt) } catch (e) { return "threw " + n }
			return String(n)
		}
	checkEval(reads(Array), "1");
});

testCase(2, function () {

		function reads(C, args) {
			var n = 0
			var nt = function () {}.bind()
			Object.defineProperty(nt, "prototype", {get: function () { n++; return {} }})
			try { Reflect.construct(C, args || [], nt) } catch (e) { return "threw " + n }
			return String(n)
		}
	checkEval(reads(Error), "1");
});

testCase(3, function () {

		function reads(C, args) {
			var n = 0
			var nt = function () {}.bind()
			Object.defineProperty(nt, "prototype", {get: function () { n++; return {} }})
			try { Reflect.construct(C, args || [], nt) } catch (e) { return "threw " + n }
			return String(n)
		}
	checkEval(reads(Promise, [function () {}]), "1");
});

testCase(4, function () {

		  function nt() {}
		  nt.prototype = {tag: "custom"}
		  checkEval(Reflect.construct(Array, [], nt).tag + "," +
		  Reflect.construct(Error, [], nt).tag + "," +
		  Reflect.construct(Map, [], nt).tag + "," +
		  Reflect.construct(Promise, [function () {}], nt).tag, "custom,custom,custom,custom");
});

testCase(5, function () {
checkEval((0, eval)("\n\t\t  var nt = function () {}.bind()\n\t\t  Object.defineProperty(nt, \"prototype\", {get: function () { throw new RangeError() }})\n\t\t  try { Reflect.construct(Promise, [], nt); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {

		  var ran = false
		  var nt = function () {}.bind()
		  Object.defineProperty(nt, "prototype", {get: function () { throw new RangeError() }})
		  var caught = ""
		  try { Reflect.construct(Promise, [function () { ran = true }], nt) }
		  catch (e) { caught = e.constructor.name }
		  checkEval(caught + "," + ran, "RangeError,false");
});

testCase(7, function () {
checkEval((0, eval)("try { Promise(function () {}); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(8, function () {
checkEval((0, eval)("try { Promise.call(null, function () {}); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
checkEval((0, eval)("\n\t\t  var nt = function () {}.bind()\n\t\t  Object.defineProperty(nt, \"prototype\", {get: function () { throw new RangeError() }})\n\t\t  try { Reflect.construct(ArrayBuffer, [7 * 1125899906842624], nt); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

;__ce.end(undefined);

/*---
description: go-quickjs TestConstructNewTarget
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function isConstructor(f) {
	  try { Reflect.construct(function () {}, [], f); } catch (e) { return false; }
	  return true;
	}
	checkEval([isConstructor(Array.prototype.map), isConstructor(Object.keys),
		   isConstructor(Math.max), isConstructor(RegExp.prototype[Symbol.match])].join(","), "false,false,false,false");
});

testCase(1, function () {
function isConstructor(f) {
	  try { Reflect.construct(function () {}, [], f); } catch (e) { return false; }
	  return true;
	}
	checkEval([isConstructor(Array), isConstructor(RegExp), isConstructor(Proxy),
		   isConstructor(class {}), isConstructor(function () {})].join(","), "true,true,true,true,true");
});

testCase(2, function () {
function isConstructor(f) {
	  try { Reflect.construct(function () {}, [], f); } catch (e) { return false; }
	  return true;
	}
	checkEval([isConstructor(() => {}), isConstructor({m() {}}.m),
		   isConstructor(function* () {}), isConstructor(async function () {})].join(","), "false,false,false,false");
});

testCase(3, function () {
function B() {} function D() {} D.prototype = {tag: "D"};
		  checkEval(String(Reflect.construct(B, [], D).tag), "D");
});

testCase(4, function () {
class A { constructor() { this.nt = new.target.name; } } function F() {}
		  checkEval(String(Reflect.construct(A, [], F).nt), "F");
});

testCase(5, function () {
function F() {}
		  checkEval(String(Object.getPrototypeOf(Reflect.construct(Array, [], F)) === F.prototype), "true");
});

testCase(6, function () {
function F() {} var a = Reflect.construct(Array, [1, 2], F);
		  checkEval([a.length, Array.isArray(a)].join(","), "2,true");
});

testCase(7, function () {
checkEval(String(Reflect.construct(Array, [3]).length), "3");
});

testCase(8, function () {
class B { constructor() { this.nt = new.target.name; } } class D extends B {}
		  checkEval(new D().nt, "D");
});

testCase(9, function () {
class A extends Array {} var a = new A(); a.push(1);
		  checkEval([a.length, a instanceof A].join(","), "1,true");
});

testCase(10, function () {
checkThrows("TypeError", function () {
Reflect.construct(Math.max, [])
});
});

testCase(11, function () {
checkThrows("TypeError", function () {
Reflect.construct(function () {}, [], 1)
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
Reflect.construct(function () {}, [], Math.max)
});
});

testCase(13, function () {
checkThrows("TypeError", function () {
Reflect.construct({}, [])
});
});

testCase(14, function () {
checkThrows("TypeError", function () {
new (function* () {})()
});
});

;__ce.end(undefined);

/*---
description: go-quickjs TestCallTree
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function who() { var x = this; return x === globalThis }
		  function strictWho() { "use strict"; var x = this; return x }
		  var o = { m: function () { var x = this; return x === o } };
		  String.prototype.typeOfThis = function () { var x = this; return typeof x };
		  String.prototype.strictTypeOfThis = function () { "use strict"; var x = this; return typeof x };
		  Number.prototype.typeOfThis = String.prototype.typeOfThis;
		  function loop() { var r; for (var i = 0; i < 5; i++) r = [who(), strictWho(), o.m(), "s".typeOfThis(), "s".strictTypeOfThis(), (5).typeOfThis()]; return r.join() }
		  checkEval(loop() + " " + loop(), "true,,true,object,string,object true,,true,object,string,object");
});

testCase(1, function () {
function args(a, b) { var n = arguments.length; return n + ":" + a + ":" + b }
		  function loop() { var r = []; for (var i = 0; i < 3; i++) r.push(args(1), args(1, 2, 3)); return r.join() }
		  checkEval(loop(), "1:1:undefined,3:1:2,1:1:undefined,3:1:2,1:1:undefined,3:1:2");
});

testCase(2, function () {
function mk(n) { var fs = []; for (var i = 0; i < 2; i++) { let j = i + n; fs.push(function () { return j }) } return fs }
		  function loop() { var s = []; for (var k = 0; k < 3; k++) { var fs = mk(k * 10); s.push(fs[0](), fs[1]()) } return s.join() }
		  checkEval(loop(), "0,1,10,11,20,21");
});

testCase(4, function () {
var fs = [function () { var x = 1; return x }, function () { var x = 2; return x }, Math.max,
		    function () { "use strict"; var x = this; return x === undefined }.bind(undefined), function (a) { var x = a; return x }];
		  function loop() { var r = []; for (var i = 0; i < 10; i++) r.push(fs[i % 5](7)); return r.join() }
		  checkEval(loop(), "1,2,7,true,7,1,2,7,true,7");
});

testCase(5, function () {
"use strict"; function tc(n) { var m = n; return m == 0 ? "done" : tc(m - 1) }
		  var r; for (var i = 0; i < 3; i++) r = tc(1000); checkEval(r, "done");
});

testCase(6, function () {
function down(n) { var m = n; return 1 + down(m + 1) }
		  var r = []; for (var i = 0; i < 3; i++) { try { down(0) } catch (e) { r.push(e.name) } } checkEval(r.join(), "RangeError,RangeError,RangeError");
});

;__ce.end(undefined);

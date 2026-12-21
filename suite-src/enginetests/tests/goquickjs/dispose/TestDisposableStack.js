/*---
description: go-quickjs TestDisposableStack
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []; var s = new DisposableStack();
		  var r = s.use({[Symbol.dispose]() { log.push("a") }});
		  s.defer(() => log.push("b")); s.adopt(7, v => log.push("c" + v)); s.use(null);
		  s.dispose(); s.dispose(); checkEval(log.join() + "|" + s.disposed + "|" + typeof r, "c7,b,a|true|object");
});

testCase(2, function () {
var errs = []; var s = new DisposableStack();
		  for (var f of [() => s.use(1), () => s.use({}), () => s.defer(1)]) {
		    try { f() } catch (e) { errs.push(e.constructor.name) }
		  }
		  s.dispose(); try { s.use({}) } catch (e) { errs.push(e.constructor.name) }
		  checkEval(errs.join(), "TypeError,TypeError,TypeError,ReferenceError");
});

testCase(3, function () {
var log = []; var s = new DisposableStack(); s.defer(() => log.push(1));
		  var m = s.move(); s.dispose(); log.push("moved"); m.dispose();
		  checkEval([log, s.disposed, m.disposed, DisposableStack.prototype[Symbol.dispose] === DisposableStack.prototype.dispose].join("|"), "moved,1|true|true|true");
});

testCase(4, function () {
var e = new SuppressedError(1, 2, "m"); checkEval([e.error, e.suppressed, e.message, e instanceof Error,
		   SuppressedError.length, Object.keys(e).length].join(), "1,2,m,true,3,0");
});

testCase(5, function () {
checkEval([typeof Symbol.dispose, Symbol.asyncDispose.description].join(), "symbol,Symbol.asyncDispose");
});

testCase(6, function () {
var closed = 0; function* g() { try { yield 1 } finally { closed++ } }
		  var it = g(); it.next(); it[Symbol.dispose](); checkEval(closed, "1");
});

;__ce.end(undefined);

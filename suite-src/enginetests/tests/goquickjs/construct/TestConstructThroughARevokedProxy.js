/*---
description: go-quickjs TestConstructThroughARevokedProxy
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var handle\n\t\t  handle = Proxy.revocable(function () {}, {get: function () { handle.revoke() }})\n\t\t  try { new handle.proxy(); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("var h = Proxy.revocable(function () {}, {}); h.revoke()\n\t\t  try { new h.proxy(); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
var p = new Proxy(function (a) { this.a = a }, {})
		  checkEval(String(new p(5).a), "5");
});

;__ce.end(undefined);

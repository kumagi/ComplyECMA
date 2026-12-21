/*---
description: go-quickjs TestPromiseCombinatorProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var called = 0, got;
		  var o = {then: function (f, j) { called += 1; got = j; return "x" }};
		  var res = Promise.prototype.catch.call(o, 1);
		  var r = [called, res, got].join(",");
;
checkAsync(function () {
return r;
}, "1,x,1");

;__ce.end(undefined, $DONE);

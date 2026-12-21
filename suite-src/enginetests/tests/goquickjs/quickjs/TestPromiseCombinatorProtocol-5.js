/*---
description: go-quickjs TestPromiseCombinatorProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = "none", order = [];
		  Promise.resolve(7)
		    .finally(function () { order.push("f"); return Promise.resolve(0) })
		    .then(function (v) { order.push("t" + v); r = order.join(",") });
;
checkAsync(function () {
return r;
}, "f,t7");

;__ce.end(undefined, $DONE);

/*---
description: go-quickjs TestPromiseCombinatorProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = "none";
		  Promise.reject(new RangeError()).finally(function () {})
		    .catch(function (e) { r = e.constructor.name });
;
checkAsync(function () {
return r;
}, "RangeError");

;__ce.end(undefined, $DONE);

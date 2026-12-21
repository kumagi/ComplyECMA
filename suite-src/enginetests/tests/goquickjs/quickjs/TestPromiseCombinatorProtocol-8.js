/*---
description: go-quickjs TestPromiseCombinatorProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = "none";
		  Promise.try(function () { throw new TypeError() })
		    .catch(function (e) { r = e.constructor.name });
;
checkAsync(function () {
return r;
}, "TypeError");

;__ce.end(undefined, $DONE);

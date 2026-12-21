/*---
description: go-quickjs TestPromiseCombinatorProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = "none";
		  Promise.try(function () { return 5 }).then(function (v) { r = String(v) });
;
checkAsync(function () {
return r;
}, "5");

;__ce.end(undefined, $DONE);

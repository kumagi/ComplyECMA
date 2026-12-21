/*---
description: go-quickjs TestPromiseCombinatorProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var f; new Promise(function (resolve) { f = resolve });
		  var r = [f.name, f.length].join(",");
;
checkAsync(function () {
return r;
}, ",1");

;__ce.end(undefined, $DONE);

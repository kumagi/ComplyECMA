/*---
description: go-quickjs TestPromiseCombinatorProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = "none";
		  Promise.allSettled([Promise.resolve(1), Promise.reject(2)]).then(function (v) {
		    r = v.map(function (o) { return o.status }).join(",")
		  });
;
checkAsync(function () {
return r;
}, "fulfilled,rejected");

;__ce.end(undefined, $DONE);

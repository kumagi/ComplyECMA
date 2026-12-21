/*---
description: go-quickjs TestPromiseCombinators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.allSettled([Promise.resolve(1), Promise.reject(2)])
		   .then(v => r = v.map(x => x.status).join(","))
;
checkAsync(function () {
return r;
}, "fulfilled,rejected");

;__ce.end(undefined, $DONE);

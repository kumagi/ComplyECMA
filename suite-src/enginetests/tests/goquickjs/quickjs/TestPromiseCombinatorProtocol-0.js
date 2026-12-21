/*---
description: go-quickjs TestPromiseCombinatorProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = "none";
		  Promise.any([Promise.reject(1), Promise.reject(2)]).catch(function (e) {
		    r = [e.constructor.name, e.errors.join("|")].join(",")
		  });
;
checkAsync(function () {
return r;
}, "AggregateError,1|2");

;__ce.end(undefined, $DONE);

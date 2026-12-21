/*---
description: go-quickjs TestPromiseCombinatorProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = "none";
		  Promise.any([]).catch(function (e) {
		    r = [e.constructor.name, e.errors.length].join(",")
		  });
;
checkAsync(function () {
return r;
}, "AggregateError,0");

;__ce.end(undefined, $DONE);

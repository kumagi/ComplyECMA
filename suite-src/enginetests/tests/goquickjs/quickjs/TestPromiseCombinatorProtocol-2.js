/*---
description: go-quickjs TestPromiseCombinatorProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = "none", n = 0;
		  var thenable = {then: function (f) { f(1); f(2) }};
		  Promise.all([thenable, Promise.resolve(3)]).then(function (v) {
		    r = v.join(",")
		  });
;
checkAsync(function () {
return r;
}, "1,3");

;__ce.end(undefined, $DONE);

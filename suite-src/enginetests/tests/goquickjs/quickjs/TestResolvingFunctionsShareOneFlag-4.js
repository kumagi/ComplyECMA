/*---
description: go-quickjs TestResolvingFunctionsShareOneFlag
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var r = ""
		new Promise(function () { throw new Error("thrown") })
		  .catch(function (e) { r = e.message })
;
checkAsync(function () {
return r;
}, "thrown");

;__ce.end(undefined, $DONE);

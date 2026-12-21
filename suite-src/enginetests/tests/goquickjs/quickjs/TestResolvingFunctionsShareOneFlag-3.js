/*---
description: go-quickjs TestResolvingFunctionsShareOneFlag
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var r = ""
		new Promise(function (resolve, reject) { resolve("first"); reject("second") })
		  .then(function (v) { r = "ok:" + v }, function (e) { r = "no:" + e })
;
checkAsync(function () {
return r;
}, "ok:first");

;__ce.end(undefined, $DONE);

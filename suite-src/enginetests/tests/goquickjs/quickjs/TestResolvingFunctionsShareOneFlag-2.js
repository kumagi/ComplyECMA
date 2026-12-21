/*---
description: go-quickjs TestResolvingFunctionsShareOneFlag
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var r = ""
		new Promise(function (resolve, reject) { reject("first"); resolve("second") })
		  .then(function (v) { r = "ok:" + v }, function (e) { r = "no:" + e })
;
checkAsync(function () {
return r;
}, "no:first");

;__ce.end(undefined, $DONE);

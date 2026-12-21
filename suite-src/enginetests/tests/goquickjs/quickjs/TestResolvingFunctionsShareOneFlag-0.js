/*---
description: go-quickjs TestResolvingFunctionsShareOneFlag
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var r = ""
		var thenable = {then: function (res) { res("adopted") }}
		new Promise(function (resolve) {
		  resolve(thenable)
		  throw new Error("ignored")
		}).then(function (v) { r = v }, function (e) { r = "rejected:" + e.message })
;
checkAsync(function () {
return r;
}, "adopted");

;__ce.end(undefined, $DONE);

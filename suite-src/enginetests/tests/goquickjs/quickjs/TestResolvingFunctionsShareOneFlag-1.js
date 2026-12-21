/*---
description: go-quickjs TestResolvingFunctionsShareOneFlag
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var r = ""
		var inner = {then: function (res) { res("inner") }}
		var outer = {then: function (res) { res(inner); throw new Error("ignored") }}
		new Promise(function (resolve) { resolve(outer) })
		  .then(function (v) { r = v }, function (e) { r = "rejected:" + e.message })
;
checkAsync(function () {
return r;
}, "inner");

;__ce.end(undefined, $DONE);

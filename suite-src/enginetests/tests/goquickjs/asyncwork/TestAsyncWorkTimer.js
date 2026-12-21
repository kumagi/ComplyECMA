/*---
description: go-quickjs TestAsyncWorkTimer
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var out = []
		setTimeout(() => { out.push("b"); Promise.resolve().then(() => out.push("c")) }, 20)
		setTimeout(() => out.push("a"), 5)
;
checkAsync(function () {
return out.join("");
}, "abc");

;__ce.end(undefined, $DONE);

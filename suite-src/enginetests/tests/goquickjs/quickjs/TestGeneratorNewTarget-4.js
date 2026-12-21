/*---
description: go-quickjs TestGeneratorNewTarget
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var o = {async m() { return async () => new.target }}
		 var count = 0
		 o.m().then(f => { count++; return f() }).then(v => { r = String(v) + "," + count })
;
checkAsync(function () {
return r;
}, "undefined,1");

;__ce.end(undefined, $DONE);

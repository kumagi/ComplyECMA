/*---
description: go-quickjs TestBodyVarsShadowParameters
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r; async function f(x, g = () => x) { var x = 2; await 0; x = 3; return g() + "," + x } f(1).then(v => r = v)
;
checkAsync(function () {
return r;
}, "1,3");

;__ce.end(undefined, $DONE);

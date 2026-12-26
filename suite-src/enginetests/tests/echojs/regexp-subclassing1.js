/*---
description: echojs regexp-subclassing1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

// "basic functionality" from kangax
function test() {
    class R extends RegExp {}
    var r = new R("baz", "g");
    return r.global && r.source === "baz";
}
console.log(test());

;__ce.end("true\n");

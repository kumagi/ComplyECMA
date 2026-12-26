/*---
description: echojs regexp-subclassing3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none
// "RegExp.prototype.test" from kangax
function test() {
    class R extends RegExp {}
    var r = new R("baz");
    return r.test("foobarbaz");
}
console.log(test());

;__ce.end("true\n");

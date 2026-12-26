/*---
description: echojs set-subclassing1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

// "Set is subclassable" from kangax
function test() {
    var obj = {};
    class S extends Set {}
    var set = new S();

    set.add(123);
    set.add(123);

    return set.has(123);
}
console.log(test());

;__ce.end("true\n");

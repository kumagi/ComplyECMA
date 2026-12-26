/*---
description: echojs reflect1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

function test() {
    var i,
        names = [
            "apply",
            "construct",
            "defineProperty",
            "deleteProperty",
            "getOwnPropertyDescriptor",
            "getPrototypeOf",
            "has",
            "isExtensible",
            "set",
            "setPrototypeOf",
        ];

    if (typeof Reflect !== "object") {
        return false;
    }
    for (i = 0; i < names.length; i++) {
        if (!(names[i] in Reflect)) {
            return false;
        }
    }
    return true;
}
console.log(test());

;__ce.end("true\n");

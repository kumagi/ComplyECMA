/*---
description: echojs object18.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

function test() {
    var x = "y",
        valueSet,
        obj = {
            get [x]() {
                return 1;
            },
            set [x](value) {
                valueSet = value;
            },
        };
    obj.y = "foo";
    return obj.y === 1 && valueSet === "foo";
}

console.log(test());

;__ce.end("true\n");

/*---
description: echojs object17.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm
// "computed shorthand methods" from kangax
function test() {
    var x = "y";
    return (
        {
            [x]() {
                return 1;
            },
        }.y() === 1
    );
}

console.log(test());

;__ce.end("true\n");

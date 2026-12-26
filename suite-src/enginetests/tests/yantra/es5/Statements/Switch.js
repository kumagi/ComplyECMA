/*---
description: yantra es5/Statements/Switch.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = "a";
function run() {
    switch (a) {
        case "a":
            a = "b";
            break;
        case "b":
            a = "a";
            break;
        default:
            a = "1";
            break;
    }
}
run();
run();
assert.strictEqual(a, "a");
a = "2";
run();
assert.strictEqual(a, "1");

;__ce.end(undefined);

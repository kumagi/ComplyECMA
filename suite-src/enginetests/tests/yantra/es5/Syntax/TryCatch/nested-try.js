/*---
description: yantra es5/Syntax/TryCatch/nested-try.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function evaluate() {
    var error = null;
    try {
        if (error)
            return "a";
        try {
            console.log("a");
        } catch (e) {
            console.warn(e);
        }
    } finally {
        error = "a";
    }
    assert.strictEqual(error, "a");
}

evaluate();
;__ce.end(undefined);

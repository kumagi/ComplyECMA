/*---
description: yantra es5/Syntax/TryCatch/try-finally.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var error = null;
try {
    console.log("a");
} finally {
    error = "a";
}
assert.strictEqual(error, "a");
;__ce.end(undefined);

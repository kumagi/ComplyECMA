/*---
description: yantra es5/Syntax/TryCatch/try.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var error = null;
try {
    (undefined).name();
} catch (e) {
    error = e;
}
assert(error, error);
;__ce.end(undefined);

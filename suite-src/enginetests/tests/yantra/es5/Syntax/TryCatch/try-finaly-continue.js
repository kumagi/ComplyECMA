/*---
description: yantra es5/Syntax/TryCatch/try-finaly-continue.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [1,2,3];
var n = [];
for (let i of a) {
    try {
        (undefined).name();
    } catch (e) {
        n.push(i);
    } finally {
        // continue;
    }
}
console.log(n.toString());
assert.strictEqual(n.toString(), '1,2,3');
console.log('This test is pending !!')
;__ce.end(undefined);

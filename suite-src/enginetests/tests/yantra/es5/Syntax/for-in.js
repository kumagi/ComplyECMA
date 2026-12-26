/*---
description: yantra es5/Syntax/for-in.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var obj = {
    a: 1,
    b: 2
};
var a = [];
for (var i in obj) {
    a.push(i);
}
assert.strictEqual("a,b", a.toString());
;__ce.end(undefined);

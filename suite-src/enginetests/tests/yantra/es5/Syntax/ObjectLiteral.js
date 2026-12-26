/*---
description: yantra es5/Syntax/ObjectLiteral.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = {
    b: 3
};

assert.strictEqual(a.b, 3);

var c = {
    get c() {
        return "d";
    }
};
assert.strictEqual(c.c, "d");
;__ce.end(undefined);

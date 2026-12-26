/*---
description: yantra es6/Syntax/coalesce/call-ts.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = {
    add(a, b) {
        return a + b;
    }
};

assert.strictEqual(2, a.add?.(1, 1));


var a = {
    add(a, b) {
        return a + b;
    }
};

var _a;
assert.strictEqual(2, (_a = a.add) === null || _a === void 0 ? void 0 : _a.call(this,1,1));
;__ce.end(undefined);

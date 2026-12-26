/*---
description: yantra es5/Syntax/Variables/let.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = "a";

var aInFunction = null;
var aInScope = null;

(function () {
    var a = "b";
    {
        let a = "c";
        aInScope = a;
    }
    aInFunction = a;
})();

var aOutside = a;

assert.strictEqual("b", aInFunction);
assert.strictEqual("a", aOutside);
assert.strictEqual("c", aInScope);
;__ce.end(undefined);

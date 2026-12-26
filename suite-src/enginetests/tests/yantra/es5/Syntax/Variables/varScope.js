/*---
description: yantra es5/Syntax/Variables/varScope.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = "a";

var aInFunction = null;

(function () {
    var a = "b";
    aInFunction = a;
})();

var aOutside = a;

assert.strictEqual("b", aInFunction);
assert.strictEqual("a" , aOutside);
;__ce.end(undefined);

/*---
description: yantra es5/Statements/Loop.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
(function () {
    var a = 1;
    var b = "";
    while (a < 10) {
        a++;
        b += a;
    }
    assert.strictEqual("2345678910", b);
})();
(function () {
    var a = 1;
    var b = "";
    while (a <= 10) {
        b += a;
        a++;
    }
    assert.strictEqual("12345678910", b);
})()
;__ce.end(undefined);

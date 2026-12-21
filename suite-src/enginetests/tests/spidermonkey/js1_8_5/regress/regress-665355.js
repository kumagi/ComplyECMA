/*---
description: sm js1_8_5/regress/regress-665355.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
var x = new ArrayBuffer(2);

var test = function(newProto) {
try {
    x.__proto__ = newProto;
    return false;
} catch(e) {
    return true;
}
}

assertEq(test(x), true);
assertEq(test({}), true);
assertEq(test(null), true);

reportCompare(true, true);

;__ce.end(undefined);

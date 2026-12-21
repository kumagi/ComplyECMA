/*---
description: sm ecma_3/Array/regress-619970.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-shell.js]
flags: [noStrict]
---*/
function test() {
    delete arguments[1];
    return Array.prototype.join.call(arguments);
}
assertEq(test(1,2,3), "1,,3");
Object.prototype[1] = "ponies!!!1";
assertEq(test(1,2,3), "1,ponies!!!1,3");
reportCompare(true,true);

;__ce.end(undefined);

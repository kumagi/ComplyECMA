/*---
description: jit collections/for-in.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// for-in loops on Maps and Sets enumerate properties.

var test = function test(obj) {
    assertEq(Object.keys(obj).length, 0);

    var i = 0, v;
    for (v in obj)
        i++;
    assertEq(i, 0);

    obj.ownProp = 1;
    assertEq(Object.keys(obj).join(), "ownProp");

    for (v in obj)
        i++;
    assertEq(i, 1);
    assertEq(v, "ownProp");

    delete obj.ownProp;
};

test(Map.prototype);
test(new Map);
test(Set.prototype);
test(new Set);

;__ce.end(undefined);

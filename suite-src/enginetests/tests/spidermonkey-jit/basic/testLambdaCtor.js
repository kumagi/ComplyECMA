/*---
description: jit basic/testLambdaCtor.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testLambdaCtor() {
    var a = [];
    for (var x = 0; x < 9; ++x) {
        var f = function(){};
        a[a.length] = new f;
    }

    assertEq([8].__proto__ !== a[7].__proto__, true);

    // Assert that the last f was properly constructed.
    return a[8].__proto__ === f.prototype;
}
assertEq(testLambdaCtor(), true);

;__ce.end(undefined);

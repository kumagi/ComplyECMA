/*---
description: jit basic/testFoldPropertyAccess.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

var cases = [
    function (obj) {
        return obj["ab"];
    },
    function (obj) {
        return obj["a" + "b"];
    },
    function (obj) {
        return obj[0 ? "cd" : "ab"];
    },
    function (obj) {
        return obj[true ? "ab" : "cd"];
    },
    function (obj) {
        return obj[(1 + 0) ? "ab" : "cd"];
    }
]

for (var i = 0; i < cases.length; i++) {
    assertEq(cases[i]({ab: 42}), 42);
    assertEq(cases[i]({cd: 120}), undefined);
}

;__ce.end(undefined);

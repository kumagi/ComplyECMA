/*---
description: jit arguments/rest-arguments-as-parameters.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f1(...arguments) {
    assertEq("1,2,3", arguments.toString());
}
f1(1, 2, 3);
function f2(arguments, ...rest) {
    assertEq(arguments, 42);
    assertEq("1,2,3", rest.toString());
}
f2(42, 1, 2, 3);
;__ce.end(undefined);

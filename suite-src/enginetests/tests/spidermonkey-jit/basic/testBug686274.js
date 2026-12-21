/*---
description: jit basic/testBug686274.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't Baseline-compile the huge array literal with --baseline-eager
// as it's slow, especially in debug builds.
setJitCompilerOption("baseline.warmup.trigger", 2);

function f(N) {
    var body = "return [";
    for (var i = 0; i < N-1; i++)
        body += "1,";
    body += "2]";
    var f = new Function(body);
    var arr = f();
    assertEq(arr.length, N);
    assertEq(arr[N-1], 2);
}
f(1000000);

;__ce.end(undefined);

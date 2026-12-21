/*---
description: jit basic/save-frame-chain.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Error().stack (ScriptFrameIter) should see through JS_SaveFrameChain.
function gamma() {
    stack = Error().stack;
}
function beta() {
    evaluate("gamma()", {saveFrameChain: true});
}
function alpha() {
    beta();
}
alpha();

assertEq(/alpha/.test(stack), true);
assertEq(/beta/.test(stack), true);
assertEq(/gamma/.test(stack), true);

;__ce.end(undefined);

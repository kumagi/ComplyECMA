/*---
description: duk bug/test-bug-global-eval-redeclare.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Bug in handling of variable redeclaration from eval/global code.
 *  The redeclaration must happen in a separate compilation unit for
 *  the bug to manifest, e.g. eval code must redeclare a global variable.
 */

/*===
function
fn called
[object Math]
[object Math]
===*/

var global = new Function('return this')();

// Redeclare from eval without initializer, should be no-op.

global.fn = function () {
    print('fn called');
};

(0, eval)('var fn;');

print(typeof fn);
try {
    fn();
} catch (e) {
    print(e.stack || e);
}

// Related issue: redeclare Math from global code, should be no-op.

print(Math);
var Math;
print(Math);


;__ce.end("function\nfn called\n[object Math]\n[object Math]\n");

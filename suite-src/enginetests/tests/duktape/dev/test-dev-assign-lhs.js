/*---
description: duk dev/test-dev-assign-lhs.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
ReferenceError
===*/

/* Valid LeftHandSideExpression which is invalid for assignment
 * is a run-time ReferenceError, not a SyntaxError.  E5 allows
 * a LHS Reference to be returned from a function, although it
 * provides no standard way of doing so.
 */

try {
    eval("f() = 1");
} catch (e) {
    print(e.name);
}


;__ce.end("ReferenceError\n");

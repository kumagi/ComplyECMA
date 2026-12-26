/*---
description: jint LeafCallTests::StrictLeafKeepsStrictAssignmentSemantics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    function makeStrict() {
        'use strict';
        return function () { strictLeafUndeclared = 1; };
    }
    var f = makeStrict();
    try { f(); } catch (e) { }
    try { f(); return 'no-throw'; } catch (e) { return e.constructor.name; }
})(), "ReferenceError");

;__ce.end(undefined);

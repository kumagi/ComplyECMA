/*---
description: jint CatchBindingTests::CatchBindingShadowsOuterAndDoesNotLeak
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

var e = 'outer';
var caught = (function () { try { throw 'shadow'; } catch (e) { return e; } })();
checkEval(caught + '|' + e, "shadow|outer");

;__ce.end(undefined);

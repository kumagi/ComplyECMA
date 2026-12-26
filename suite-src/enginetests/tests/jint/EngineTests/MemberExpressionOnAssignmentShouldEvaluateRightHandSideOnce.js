/*---
description: jint EngineTests::MemberExpressionOnAssignmentShouldEvaluateRightHandSideOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var callCount = 0;
            function produce() { callCount++; return 'abc'; }
            var x;
            var len = (x = produce()).length;
;
checkEval(callCount, "1");
checkEval(len, "3");
checkEval(x, "abc");

;__ce.end(undefined);

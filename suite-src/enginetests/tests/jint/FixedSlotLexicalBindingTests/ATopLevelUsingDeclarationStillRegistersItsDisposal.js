/*---
description: jint FixedSlotLexicalBindingTests::ATopLevelUsingDeclarationStillRegistersItsDisposal
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var disposed = false;
            function f(a) {
                using r = { [Symbol.dispose]: function () { disposed = true; } };
                return a + ':' + disposed;
            }
            var during = f(1);
;
checkEval(during, "1:false");
checkEval(disposed, "true");

;__ce.end(undefined);

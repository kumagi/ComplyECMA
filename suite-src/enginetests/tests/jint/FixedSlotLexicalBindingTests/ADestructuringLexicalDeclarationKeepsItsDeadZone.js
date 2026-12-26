/*---
description: jint FixedSlotLexicalBindingTests::ADestructuringLexicalDeclarationKeepsItsDeadZone
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function f(a) {
                var seen;
                try { seen = p; } catch (e) { seen = e.constructor.name; }
                const { p, q } = a;
                return seen + ':' + p + ':' + q;
            }
;
checkEval(f({ p: 1, q: 2 }), "ReferenceError:1:2");

;__ce.end(undefined);

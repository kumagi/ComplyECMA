/*---
description: jint FixedSlotLexicalBindingTests::AThrowBeforeTheDeclarationLeavesNoInitializedValueForTheNextCall
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function f(a) {
                if (a === 0) { throw new Error('early'); }
                let x = a;
                return x;
            }
            function probe(a) {
                var seen;
                try { seen = x; } catch (e) { seen = e.constructor.name; }
                let x = a;
                return seen;
            }
            function run() {
                var out = [];
                try { f(0); } catch (e) { out.push(e.message); }
                out.push(f(1));
                try { f(0); } catch (e) { out.push(e.message); }
                out.push(probe(2));
                return out.join(',');
            }
;
checkEval(run(), "early,1,early,ReferenceError");

;__ce.end(undefined);

/*---
description: jint FixedSlotLexicalBindingTests::TheDeadZoneIsObservableAcrossAnAwaitBoundary
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var result;
            async function f(n) {
                var seen;
                try { seen = x; } catch (e) { seen = e.constructor.name; }
                await Promise.resolve(0);
                let x = n;
                return seen + ':' + x;
            }
            f(3).then(function (r) { result = r; }, function (e) { result = 'threw:' + e; });
;
checkAsync(function () {
return result;
}, "ReferenceError:3");

;__ce.end(undefined, $DONE);

/*---
description: jint FixedSlotLexicalBindingTests::ResumingAfterAnAwaitDoesNotPutInitializedSlotsBackIntoTheDeadZone
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

            var result;
            async function f(n) {
                let x = n + 1;
                const c = 10;
                var v = 5;
                await Promise.resolve(0);
                return x + c + v;
            }
            f(1).then(function (r) { result = r; }, function (e) { result = 'threw:' + e; });
;
checkAsync(function () {
return result;
}, "17");

;__ce.end(undefined, $DONE);

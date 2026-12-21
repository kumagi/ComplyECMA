/*---
description: lumen bytecode::activation::tests::optional_local_call_skips_arguments_and_remaining_chain
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function call(fn) { return fn?.(++count).value; }
            function captured(fn) {
                const keep = () => fn;
                return fn?.(...[keep()]).value;
            }
            function early() { return fn?.(++count); let fn; }
            let count = 0;
            function strict(x) { "use strict"; return {value: this === undefined && x}; }
            for (let i = 1; i <= 40; ++i) {
                if (call(null) !== undefined || call(undefined) !== undefined) throw "nullish";
                if (call(strict) !== i || captured(strict) !== strict) throw "receiver";
                try { early(); throw "tdz"; } catch (e) {
                    if (!(e instanceof ReferenceError) || count !== i) throw e;
                }
            }
            checkEval("passed", "passed");
        

;__ce.end(undefined);

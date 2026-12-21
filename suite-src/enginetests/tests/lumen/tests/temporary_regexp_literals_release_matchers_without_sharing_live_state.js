/*---
description: lumen tests::temporary_regexp_literals_release_matchers_without_sharing_live_state
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function make(n) { return n & 1 ? /a/g : /b/y; }
            function drive() {
                const held = make(1);
                held.lastIndex = 17;
                for (let n = 0; n < 2000; n++) {
                    let r = make(n);
                    if (r === held || r.lastIndex !== 0 || !r.test(n & 1 ? "a" : "b"))
                        throw "stale literal";
                    // Explicitly release the slot before the next RHS is evaluated.
                    r = null;
                }
                return held.source === "a" && held.lastIndex === 17;
            }
            checkEval(drive(), "true");
            

;__ce.end(undefined);

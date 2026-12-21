/*---
description: lumen tests::set_disjoint_from_checks_live_receiver
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function check(add) {
                const set = new Set([1, 2]);
                return set.isDisjointFrom({
                    size: 1,
                    has() { throw new Error("unexpected has"); },
                    *keys() {
                        if (add) set.add(3);
                        else set.delete(2);
                        yield add ? 3 : 2;
                    }
                });
            }
            checkEval([check(true), check(false)].join(","), "false,true");
        

;__ce.end(undefined);

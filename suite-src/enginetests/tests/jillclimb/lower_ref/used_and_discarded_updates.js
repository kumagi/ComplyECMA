/*---
description: jillclimb lower_ref::used_and_discarded_updates
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function exercise() {
        let log = "", value = 5n;
        let obj = {
            get n() { log += "g"; return {valueOf(){log += "v"; return value}} },
            set n(next) { log += "s"; value = next }
        };
        for (let i = 0; i < 1; (obj.n++)) i = 1;
        ((obj.n--));
        let old = obj.n++;
        if (log !== "gvsgvsgvs" || old !== 5n || value !== 6n) throw log;
        return Number(--obj.n);
    }
    checkEval(exercise(), "5");

;__ce.end(undefined);

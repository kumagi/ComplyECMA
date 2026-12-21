/*---
description: lumen tests::jit_resets_lexical_slots_on_every_loop_entry
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function visit(values) {
            let caught = 0;
            for (let i = 0; i < values.length; ++i) {
                try { if (typeof local !== 'undefined') return -1; }
                catch (e) { if (e.name === 'ReferenceError') ++caught; }
                const local = values[i];
                if (local !== values[i]) return -2;
            }
            return caught;
        }
        const values = [{}, 'text', Symbol(), 7n, 3, true, undefined, null];
        let total = 0;
        for (let i = 0; i < 200; ++i) total += visit(values);
        checkEval(total, "1600");
    

;__ce.end(undefined);

/*---
description: lumen receiver_read_precedes_assignment_rhs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        let ran=false;
        class Base {}
        class Derived extends Base {
            constructor() {
                const assign=() => { this.x=(ran=true); };
                try { assign(); assert(false); } catch(e) { assert(e instanceof ReferenceError); }
                assert(!ran);
                super(); assign(); assert(this.x && ran);
            }
        }
        new Derived();
    
checkEval('passed', "passed");

;__ce.end(undefined);

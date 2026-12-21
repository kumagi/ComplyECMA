/*---
description: lumen derived_this_is_checked_at_each_read_not_at_entry
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if (!x) throw new Error('assertion'); }

        class Base {}
        class Derived extends Base {
            constructor() {
                const read = (yes) => yes ? this : 17;
                const make = (x) => () => [this,x];
                const nested = make(9);
                assert(read(false)===17);
                for(let i=0;i<100;i++) {
                    try { read(true); assert(false); } catch(e) { assert(e instanceof ReferenceError); }
                    try { nested(); assert(false); } catch(e) { assert(e instanceof ReferenceError); }
                }
                super();
                assert(read(true)===this && nested()[0]===this && nested()[1]===9);
            }
        }
        new Derived();
    
checkEval('passed', "passed");

;__ce.end(undefined);

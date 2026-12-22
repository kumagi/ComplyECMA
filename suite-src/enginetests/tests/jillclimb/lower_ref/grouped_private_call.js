/*---
description: jillclimb lower_ref::grouped_private_call
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C {
            #f=function(){return this};
            run() {
                if ((this?.#f)() !== this || (0, this?.#f)() !== undefined) return 0;
                let n=0;
                try { (null?.#f)(++n); } catch(e) { if (e instanceof TypeError) n+=2; }
                return n;
            }
        } checkEval(new C().run(), "3");

;__ce.end(undefined);

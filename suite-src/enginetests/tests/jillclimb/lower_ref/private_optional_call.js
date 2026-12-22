/*---
description: jillclimb lower_ref::private_optional_call
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C {
            #x=2;
            #f=function(n){return this.#x+n};
            run() {
                let i=0;
                null?.#f(i++);
                let r=(this.#\u0066)(1) + this?.#f?.(3);
                this.#f = undefined;
                this.#f?.(i++);
                return r + i;
            }
        } checkEval(new C().run(), "8");

;__ce.end(undefined);

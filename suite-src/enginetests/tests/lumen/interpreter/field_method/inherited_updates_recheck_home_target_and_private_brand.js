/*---
description: lumen interpreter::field_method::inherited_updates_recheck_home_target_and_private_brand
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function make() {
            class Base {
                #n = 1;
                bump(v) { this.#n += v }
                read() { return this.#n }
            }
            return class extends Base { bump(v) { super.bump(v * 2) } }
        }
        let C = make(), D = make(), a = new C(), b = new D();
        for (let j=0; j<30; j++) { a.bump(2); b.bump(3); }
        try { C.prototype.bump.call(b, 4); throw 1 } catch(e) { if (!(e instanceof TypeError)) throw e }
        const read = a.read;
        let calls = 0;
        Object.setPrototypeOf(C.prototype, {get bump() {
            calls++; return function(x){ this.last = x }
        }});
        a.bump({valueOf(){ calls++; return 7 }});
        a.bump(8);
        checkEval([read.call(a),b.read(),a.last,calls].join(), "121,181,16,3");
    

;__ce.end(undefined);

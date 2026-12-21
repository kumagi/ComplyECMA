/*---
description: lumen tests::descriptors_observe_mutation_and_inherited_fields_in_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const proto = { value: 1, writable: true };
        const desc = { get enumerable() { proto.value = 2; return true; } };
        Object.setPrototypeOf(desc, proto);
        const out = Object.defineProperty({}, "x", desc);
        const log = [];
        const observed = new Proxy({value: 3}, {
            has(t,k) { log.push("?" + k); return k in t },
            get(t,k) { log.push(k); return t[k] }
        });
        Object.defineProperty(out, "y", observed);
        checkEval([out.x, out.y, Object.keys(out), ...log].join(), "2,3,x,?enumerable,?configurable,?value,value,?writable,?get,?set");
    

;__ce.end(undefined);

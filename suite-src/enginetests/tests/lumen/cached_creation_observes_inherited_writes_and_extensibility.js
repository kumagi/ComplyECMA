/*---
description: lumen cached_creation_observes_inherited_writes_and_extensibility
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function set(o, v) { 'use strict'; o.x = v; }
        function method(v) { 'use strict'; this.x = v; }
        const proto = {method}, other = {method};
        let calls = 0;
        function fresh(p) { const o = Object.create(p); o.a = 1; return o; }
        for (let i=0; i<1000; ++i) {
            const a = fresh(proto), b = fresh(proto);
            set(a, i); b.method(i);
            if (a.x!==i || b.x!==i) throw 'warm';
        }
        const sealed = Object.preventExtensions(fresh(proto));
        let errors = 0;
        try { set(sealed, 1); } catch (e) { if (e instanceof TypeError) ++errors; }
        try { sealed.method(1); } catch (e) { if (e instanceof TypeError) ++errors; }
        Object.defineProperty(other, 'x', {set(v) { calls += v; }});
        set(fresh(other), 1); fresh(other).method(2);
        Object.defineProperty(proto, 'x', {
            configurable:true, set(v) { calls += v; this.received = v; }
        });
        const a = fresh(proto), b = fresh(proto);
        set(a, 4); b.method(8);
        if (calls!==15 || a.received!==4 || b.received!==8) throw 'setter';
        Object.defineProperty(proto, 'x', {value:17,writable:false});
        try { set(fresh(proto), 1); } catch (e) { if (e instanceof TypeError) ++errors; }
        try { fresh(proto).method(1); } catch (e) { if (e instanceof TypeError) ++errors; }
        if (errors!==4 || sealed.x!==17) throw 'descriptor';
        checkEval('passed', "passed");
    

;__ce.end(undefined);

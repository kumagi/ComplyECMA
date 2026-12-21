/*---
description: lumen weak_collections_preserve_key_validation_and_identity
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assertion failed'); }
             checkEval((function() { 
        const a={}, b={}, symbol=Symbol(), m=new WeakMap(), s=new WeakSet();
        for(const k of [a,b,symbol]){m.set(k,42);s.add(k)}
        assert(m.get(a)===42 && m.has(b) && s.has(symbol));
        assert(m.delete(a) && s.delete(a) && !m.delete(a) && !s.delete(a));
        assert(m.has(b) && s.has(b));
        for(const k of [1,'x',null,Symbol.for('registered')]) {
            let throws=0;
            try {m.set(k,1)} catch(e){assert(e instanceof TypeError);throws++}
            try {s.add(k)} catch(e){assert(e instanceof TypeError);throws++}
            assert(throws===2 && !m.has(k) && !s.has(k));
        }
     return 'ok'; })(), "ok");

;__ce.end(undefined);

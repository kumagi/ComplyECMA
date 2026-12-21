/*---
description: lumen computed_insertion_rechecks_callback_mutations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assertion failed'); }
             checkEval((function() { 
        for(const C of [Map,WeakMap]) {
            const key={}, other={}, m=new C();
            m.set(other,0);
            assert(m.getOrInsertComputed(key,k=>{assert(k===key);m.set(k,1);return 2})===2);
            assert(m.get(key)===2);
            assert(m.getOrInsertComputed(key,()=>{throw new Error('must not call')})===2);
            m.delete(key);
            assert(m.getOrInsertComputed(key,k=>{
                m.set(k,3);m.delete(k);m.set(k,4);return 5;
            })===5);
            assert(m.get(key)===5 && m.getOrInsert(key,6)===5);
        }
        const m=new Map();
        m.getOrInsertComputed(-0,k=>{assert(Object.is(k,0));m.clear();m.set(k,1);return 2});
        assert(m.size===1 && m.get(0)===2);
     return 'ok'; })(), "ok");

;__ce.end(undefined);

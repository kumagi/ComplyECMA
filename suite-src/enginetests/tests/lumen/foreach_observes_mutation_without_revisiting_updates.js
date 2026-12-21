/*---
description: lumen foreach_observes_mutation_without_revisiting_updates
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assertion failed'); }
             checkEval((function() { 
        for(const C of [Map,Set]) {
            const c=new C(), seen=[];
            function add(k) { if(C===Map)c.set(k,k);else c.add(k); }
            add(1);add(2);add(3);
            c.forEach((value,key)=>{
                seen.push(key);
                if(key===1){ c.delete(2);add(1);add(2); }
                if(key===3){ c.clear();add(4); }
            });
            assert(seen.join(',')==='1,3,4');
            assert(c.size===1 && c.has(4));
        }
     return 'ok'; })(), "ok");

;__ce.end(undefined);

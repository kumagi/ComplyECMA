/*---
description: lumen live_iterators_survive_delete_clear_and_reinsert
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assertion failed'); }
             checkEval((function() { 
        for(const C of [Map,Set]) {
            const c=new C();
            function add(k) { if(C===Map)c.set(k,k);else c.add(k); }
            add(1);add(2);add(3);
            const iter=c.keys(), unstarted=c.keys();
            assert(iter.next().value===1);
            c.delete(2);add(2);
            assert(iter.next().value===3);
            assert(iter.next().value===2);
            c.clear(); c.clear(); add(4);
            assert(iter.next().value===4);
            assert(unstarted.next().value===4);
            assert(iter.next().done);
            add(5);
            assert(iter.next().done);
            assert([...c.keys()].join(',')==='4,5');
            assert(c.size===2 && !c.has(1) && !c.has(2));
        }
     return 'ok'; })(), "ok");

;__ce.end(undefined);

/*---
description: lumen growth_deletion_and_bulk_construction_keep_indexes_consistent
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(ok) { if (!ok) throw new Error('assertion failed'); }
             checkEval((function() { 
        const m=new Map(), s=new Set();
        for(let i=0;i<2048;i++){ m.set('k'+i,i);s.add('k'+i); }
        for(let i=0;i<2048;i+=2){ assert(m.delete('k'+i));assert(s.delete('k'+i)); }
        assert(m.size===1024 && s.size===1024);
        for(let i=0;i<2048;i++)assert(m.has('k'+i)===(i%2===1) && s.has('k'+i)===(i%2===1));
        for(let i=0;i<2048;i+=2){m.set('k'+i,-i);s.add('k'+i)}
        assert([...m.keys()].join(',')===[...s].join(','));
        assert(m.size===2048 && m.get('k2046')===-2046);
        const grouped=Map.groupBy([1,2,3,4],n=>n%2);
        assert(grouped.get(1).join(',')==='1,3' && grouped.get(0).join(',')==='2,4');
        grouped.set(1,'updated');assert(grouped.size===2 && grouped.get(1)==='updated');
        const a=new Set([1,2,3]);a.delete(2);
        const union=a.union(new Set([3,4]));
        assert([...union].join(',')==='1,3,4' && union.has(4));
        assert([...a.intersection(new Set([3,4]))].join(',')==='3');
     return 'ok'; })(), "ok");

;__ce.end(undefined);

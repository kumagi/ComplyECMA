/*---
description: lumen bytecode::collection_insert::tests::foreign_insertions_keep_error_realms
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); } function drive() { 
            const m=new Map(),s=new Set();
            function put(c,k,v){return c.set(k,v);}
            function add(c,k){return c.add(k);}
            for(let i=0;i<1000;i++){assert(put(m,i,m)===m);assert(add(s,i)===s);}
            const r=$262.createRealm();m.set=r.global.Map.prototype.set;s.add=r.global.Set.prototype.add;
            for(let i=0;i<300;i++){assert(put(m,i,m)===m);assert(add(s,i)===s);}
            let a=false,b=false;
            try{put({set:m.set},m,m);}catch(e){a=e instanceof r.global.TypeError;}
            try{add({add:s.add},s);}catch(e){b=e instanceof r.global.TypeError;}
            assert(a && b);
            delete m.set;delete s.add;assert(put(m,1,2)===m && add(s,1)===s);
         } drive(); checkEval('passed', "passed");

;__ce.end(undefined);

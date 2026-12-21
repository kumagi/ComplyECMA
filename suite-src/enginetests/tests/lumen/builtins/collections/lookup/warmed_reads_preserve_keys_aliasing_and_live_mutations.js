/*---
description: lumen builtins::collections::lookup::tests::warmed_reads_preserve_keys_aliasing_and_live_mutations
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); } function drive() { 
            const keys=[undefined,null,true,false,0,-0,NaN,Infinity,-2,1.5,1n,'key',Symbol('key'),{}];
            const m=new Map(), s=new Set();
            function get(c,k) {return c.get(k);}
            function has(c,k) {return c.has(k);}
            for(let i=0;i<1000;i++) {
                const k=keys[i%keys.length];
                m.set(k,m); s.add(k);
                assert(get(m,k)===m && has(m,k) && has(s,k));
                m.set(k,k); assert(Object.is(get(m,k),k));
                m.delete(k); s.delete(k);
                assert(get(m,k)===undefined && !has(m,k) && !has(s,k));
            }
            m.set(undefined,17); assert(m.get()===17 && m.has());
            m.set('x',m); m.clear(); assert(get(m,'x')===undefined);
            assert(get(new Map([[m,m]]),m)===m);
         } drive(); checkEval('passed', "passed");

;__ce.end(undefined);

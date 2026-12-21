/*---
description: lumen bytecode::collection_insert::tests::moved_arguments_preserve_aliases_keys_and_insertion_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); } function drive() { 
            const m=new Map(),s=new Set();
            const keys=[undefined,null,true,0,-0,NaN,Infinity,1.5,1n,'key',Symbol('key'),{}];
            function put(k,v){assert(m.set(k,v)===m);assert(s.add(k)===s);}
            for(let i=0;i<1000;i++) {
                const k=keys[i%keys.length];put(k,m);assert(m.get(k)===m && s.has(k));
                put(k,k);assert(Object.is(m.get(k),k));
                m.delete(k);s.delete(k);
            }
            m.clear();s.clear();put(-0,-0);
            assert(1/m.keys().next().value===Infinity && 1/m.get(0)===-Infinity);
            assert(1/s.values().next().value===Infinity);
            m.clear();s.clear();put('a',1);put('b',2);
            const mi=m.keys(),si=s.values();assert(mi.next().value==='a' && si.next().value==='a');
            m.delete('b');s.delete('b');put('c',3);put('b',4);
            assert(mi.next().value==='c' && mi.next().value==='b');
            assert(si.next().value==='c' && si.next().value==='b');
            const value={};assert(new Map().set(value,value).get(value)===value);
            assert(new Set().add(value).has(value));
         } drive(); checkEval('passed', "passed");

;__ce.end(undefined);

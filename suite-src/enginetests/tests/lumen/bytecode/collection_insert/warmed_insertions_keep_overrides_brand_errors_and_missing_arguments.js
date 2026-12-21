/*---
description: lumen bytecode::collection_insert::tests::warmed_insertions_keep_overrides_brand_errors_and_missing_arguments
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) { if(!x) throw new Error('assertion'); } function drive() { 
            const m=new Map(),s=new Set();
            function put(c,k,v){return c.set(k,v);}
            function add(c,k){return c.add(k);}
            function throws(f){let yes=false;try{f();}catch(e){yes=e instanceof TypeError;}assert(yes);}
            for(let i=0;i<1000;i++){assert(put(m,i,m)===m);assert(add(s,i)===s);}
            m.set=function(k,v){return v;};assert(put(m,1,7)===7);delete m.set;
            s.add=function(k){return k;};assert(add(s,7)===7);delete s.add;
            throws(()=>put(new Proxy(m,{}),{},{}));throws(()=>add(new Proxy(s,{}),{}));
            throws(()=>put({set:Map.prototype.set}, {},{}));
            throws(()=>add({add:Set.prototype.add},{}));
            m.__ck='Set';assert(put(m,1,2)===m);m.__ck='Map';
            s.__ck='Map';assert(add(s,1)===s);s.__ck='Set';
            assert(put(m,1,2)===m && m.get(1)===2);assert(add(s,1)===s);
            m.set();assert(m.has(undefined) && m.get(undefined)===undefined);
            m.set('missing');assert(m.has('missing') && m.get('missing')===undefined);
            s.add();assert(s.has(undefined));
            const weak=new WeakMap();weak.set=Map.prototype.set;throws(()=>put(weak,{},{}));
            const ws=new WeakSet();ws.add=Set.prototype.add;throws(()=>add(ws,{}));
         } drive(); checkEval('passed', "passed");

;__ce.end(undefined);

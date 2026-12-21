/*---
description: lumen builtins::collections::brand::tests::weak_brands_survive_compaction_and_cross_realm_calls
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) {if(!x)throw new Error('assertion');} function rejects(f) {let yes=false;try{f();}catch(e){yes=e instanceof TypeError;}assert(yes);} function drive() {
            const keys=Array.from({length:100},()=>({})),m=new WeakMap(),s=new WeakSet();
            for(const key of keys){m.set(key,key);s.add(key);}
            for(let i=0;i<90;i++){assert(m.delete(keys[i]));assert(s.delete(keys[i]));}
            assert(m.get(keys[99])===keys[99] && s.has(keys[99]));
            rejects(()=>WeakMap.prototype.has.call(s,keys[99]));
            rejects(()=>WeakSet.prototype.delete.call(m,keys[99]));
            const realm=$262.createRealm(),foreign=new realm.global.WeakMap([[keys[99],17]]);
            assert(WeakMap.prototype.get.call(foreign,keys[99])===17);
            assert(realm.global.WeakSet.prototype.has.call(s,keys[99]));
            let threw=false;try{realm.global.WeakSet.prototype.has.call(m,keys[99]);}
            catch(e){threw=e instanceof realm.global.TypeError;}assert(threw);
            assert(m.has(keys[99]) && s.has(keys[99]));
        } drive();checkEval('passed', "passed");

;__ce.end(undefined);

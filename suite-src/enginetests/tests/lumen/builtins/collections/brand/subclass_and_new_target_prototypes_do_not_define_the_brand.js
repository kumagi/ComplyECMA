/*---
description: lumen builtins::collections::brand::tests::subclass_and_new_target_prototypes_do_not_define_the_brand
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) {if(!x)throw new Error('assertion');} function rejects(f) {let yes=false;try{f();}catch(e){yes=e instanceof TypeError;}assert(yes);} function drive() {
            class M extends Map{} class S extends Set{}
            class WM extends WeakMap{} class WS extends WeakSet{}
            const key={},m=new M([[key,11]]),s=new S([key]),wm=new WM([[key,12]]),ws=new WS([key]);
            for(const c of [m,s,wm,ws])assert(Reflect.ownKeys(c).length===0 && c.has(key));
            assert(m.get(key)===11 && wm.get(key)===12);
            const map=Reflect.construct(Map,[],Set);
            Map.prototype.set.call(map,key,13);
            const set=Reflect.construct(Set,[],Map);
            Set.prototype.add.call(set,key);
            assert(Object.getPrototypeOf(map)===Set.prototype && Map.prototype.get.call(map,key)===13);
            assert(Object.getPrototypeOf(set)===Map.prototype && Set.prototype.has.call(set,key));
            rejects(()=>Set.prototype.has.call(map,key));rejects(()=>Map.prototype.has.call(set,key));
            m.clear();s.clear();assert(m.set(key,14)===m && s.add(key)===s);
            Object.setPrototypeOf(m,Set.prototype);
            assert(Map.prototype.get.call(m,key)===14);rejects(()=>Set.prototype.has.call(m,key));
        } drive();checkEval('passed', "passed");

;__ce.end(undefined);

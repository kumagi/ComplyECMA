/*---
description: lumen builtins::collections::brand::tests::properties_cannot_supply_or_change_collection_slots
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) {if(!x)throw new Error('assertion');} function rejects(f) {let yes=false;try{f();}catch(e){yes=e instanceof TypeError;}assert(yes);} function drive() {
            const ctors=[Map,Set,WeakMap,WeakSet],names=['Map','Set','WeakMap','WeakSet'],key={};
            const methods=[['get','has','set','delete','clear','keys'],['has','add','delete','clear','keys'],['get','has','set','delete'],['has','add','delete']];
            for(let i=0;i<ctors.length;i++) {
                const c=new ctors[i]();assert(Reflect.ownKeys(c).length===0);
                if(i%2)c.add(key);else c.set(key,17);
                c.__ck='different';assert(c.has(key));
                delete c.__ck;
                Object.defineProperty(c,'__ck',{get(){throw 'marker getter';}});
                assert(c.has(key));if(i%2===0)assert(c.get(key)===17);
                for(let j=0;j<ctors.length;j++)if(i!==j) {
                    for(const name of methods[j]) {
                        const method=ctors[j].prototype[name];
                        rejects(()=>method.call(c,key,key));
                    }
                }
                const fake=Object.create(ctors[i].prototype);fake.__ck=names[i];
                rejects(()=>fake.has(key));
            }
        } drive();checkEval('passed', "passed");

;__ce.end(undefined);

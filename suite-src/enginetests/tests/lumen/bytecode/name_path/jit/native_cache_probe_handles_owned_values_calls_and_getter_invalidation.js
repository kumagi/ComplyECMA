/*---
description: lumen bytecode::name_path::jit::tests::native_cache_probe_handles_owned_values_calls_and_getter_invalidation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let shared;
            function make(local) { return () => [shared, target(local)]; }
            globalThis.target=function(n) { 'use strict'; if(this!==undefined) throw 'receiver'; return n; };
            function drive() {
                const values=[undefined,null,true,7,1n,'hello',Symbol('x'),{x:1}];
                for(let i=0;i<500;i++) {
                    shared=values[i%values.length];
                    const result=make(i)();
                    if(result[0]!==shared || result[1]!==i) throw 'stale value';
                }
                const reader=make(19), original=target;
                let getters=0;
                Object.defineProperty(globalThis,'target',{configurable:true,get(){getters++;return original;}});
                for(let i=0;i<30;i++) if(reader()[1]!==19) throw 'getter result';
                if(getters!==30) throw 'getter count';
                delete globalThis.target;
                let threw=false;
                try {reader();} catch(e) {threw=e instanceof ReferenceError;}
                if(!threw) throw 'missing name';
            }
            drive(); checkEval('passed', "passed");
        

;__ce.end(undefined);

/*---
description: lumen bytecode::name_path::jit::tests::exact_scope_cache_keeps_owned_values_alive_across_collection
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

                const make=Function('return function(seed){eval("var deep=seed");return function(){eval("var middle=1");return function(){eval("var inner=2");return function(n){return [deep,n]}}() }()}')();
                const object={value:7}, read=make(object);
                for(let i=0;i<500;i++) {
                    const result=read(i);
                    if(result[0]!==object || result[1]!==i) throw 'stale exact path';
                    if((i%50)===0)$262.gc();
                }
                checkEval('passed', "passed");
            

;__ce.end(undefined);

/*---
description: lumen bytecode::name_path::jit::tests::global_parent_rechecks_shadowing_shape_and_accessors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

                globalThis.shared = 3;
                let log=[];
                function make() {
                    eval('var spare=1');
                    return [function(){return shared},function(){return spare}];
                }
                let read=make()[0];
                for(let i=0;i<500;i++)if(read()!==3)throw i;
                globalThis.shared=4;
                log.push(read());
                Object.defineProperty(globalThis,'shared',{get(){log.push('get');return 6},
                    configurable:true});
                log.push(read());
                delete globalThis.shared;
                try{read()}catch(e){log.push(e.name)}
                globalThis.shared=9;
                log.push(read());
                (function(){
                    eval('var spare=0');
                    function get(){return shared}
                    for(let i=0;i<500;i++)if(get()!==9)throw i;
                    eval('var shared=8');
                    log.push(get(),read());
                })();
                checkEval(log.join(','), "4,get,6,ReferenceError,9,8,9");
            

;__ce.end(undefined);

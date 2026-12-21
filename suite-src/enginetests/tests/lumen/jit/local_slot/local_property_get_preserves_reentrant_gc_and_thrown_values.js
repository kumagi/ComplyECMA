/*---
description: lumen jit::local_slot::tests::local_property_get_preserves_reentrant_gc_and_thrown_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function assert(value){if(!value)throw new Error('assertion failed');}
            function read(receiver){return receiver.value;}
            let calls=0;
            let survivor={token:0};
            const receiver={};
            Object.defineProperty(receiver,'value',{get:function(){
                calls++;
                const held=survivor;
                survivor=null;
                $262.gc();
                survivor={token:held.token+1};
                return held.token;
            }});
            for(let i=0;i<600;i++)assert(read(receiver)===i);
            const thrown={kept:41};
            const thrower={};
            Object.defineProperty(thrower,'value',{get:function(){$262.gc();throw thrown;}});
            try{read(thrower);assert(false);}catch(error){assert(error===thrown&&error.kept===41);}
            assert(calls===600&&survivor.token===600);
            checkEval('passed', "passed");
        

;__ce.end(undefined);

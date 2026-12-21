/*---
description: lumen bytecode::array_destructure::tests::late_miss_never_emits_partial_stack_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('dense destructure');} 
            function scan(a) {
                var [a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5] = a;
                $262.gc();
                return a0.v + a8.v + (b5 === undefined ? 0 : b5.v);
            }
            const items = Array.from({length:16},(_,i)=>({v:i+1}));
            assert(scan(items)===26);
            let calls=0;
            Object.defineProperty(items,15,{get(){
                calls++; items[0]={v:100}; $262.gc(); return {v:30};
            },configurable:true});
            assert(scan(items)===40 && calls===1);
            items.length=9;
            assert(scan(items)===109);
            ; checkEval('passed', "passed");

;__ce.end(undefined);

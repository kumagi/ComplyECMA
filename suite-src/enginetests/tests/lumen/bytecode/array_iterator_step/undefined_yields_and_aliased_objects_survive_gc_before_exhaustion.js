/*---
description: lumen bytecode::array_iterator_step::tests::undefined_yields_and_aliased_objects_survive_gc_before_exhaustion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('iterator yielded step');} 
            function scan(a){var count=0,seen;for(var x of a){
                count++;$262.gc();
                if(count===1)assert(x===undefined);
                else if(count===2){seen=x;assert(x.value===9);}
                else assert(x===seen&&x.value===9);
            }return count;}
            var object={value:9};assert(scan([undefined,object,object])===3);
        ; checkEval('passed', "passed");

;__ce.end(undefined);

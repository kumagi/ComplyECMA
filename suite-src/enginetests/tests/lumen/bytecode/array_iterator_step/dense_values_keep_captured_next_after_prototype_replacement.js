/*---
description: lumen bytecode::array_iterator_step::tests::dense_values_keep_captured_next_after_prototype_replacement
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('iterator yielded step');} 
            var proto=Object.getPrototypeOf([].values()),saved=proto.next,custom=0;
            function scan(a){var sum=0;for(var x of a){
                sum+=x;proto.next=function(){custom++;return {done:true};};
            }return sum;}
            assert(scan([1,2,3])===6&&custom===0);proto.next=saved;
        ; checkEval('passed', "passed");

;__ce.end(undefined);

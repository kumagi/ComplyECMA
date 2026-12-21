/*---
description: lumen bytecode::array_iterator_step::tests::deferred_getter_resumes_with_the_original_next
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('iterator yielded step');} 
            var proto=Object.getPrototypeOf([].values()),next=proto.next,reads=0;
            function scan(a){var sum=0;for(var x of a){
                sum+=x;
                if(x===1){
                    proto.next=function(){throw 'replacement';};
                    Object.defineProperty(a,1,{get:function(){reads++;return 2;}});
                }
            }return sum;}
            assert(scan([1,0,3])===6&&reads===1);
            proto.next=next;
        ; checkEval('passed', "passed");

;__ce.end(undefined);

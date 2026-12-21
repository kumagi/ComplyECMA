/*---
description: lumen bytecode::array_iterator_step::tests::body_installed_element_getter_falls_back_once_then_resumes_fast_steps
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('iterator yielded step');} 
            var reads=0;
            function scan(a){var sum=0;for(var x of a){
                sum+=x;if(x===1)Object.defineProperty(a,'1',{get:function(){reads++;$262.gc();return 2;},configurable:true});
            }return sum;}
            assert(scan([1,2,3,4])===10&&reads===1);
        ; checkEval('passed', "passed");

;__ce.end(undefined);

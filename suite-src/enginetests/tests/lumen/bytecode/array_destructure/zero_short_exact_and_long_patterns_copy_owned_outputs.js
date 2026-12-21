/*---
description: lumen bytecode::array_destructure::tests::zero_short_exact_and_long_patterns_copy_owned_outputs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('dense destructure');} 
            function empty(a){var []=a;return 1;}
            function one(a){var [x]=a;return x;}
            function pair(a){var [x,y]=a;return x===undefined?0:y===undefined?x:x+y;}
            function three(a){var [x,y,z]=a;return z;}
            assert(empty([])===1&&empty([1])===1);
            assert(one([])===undefined&&one([3])===3&&one([3,4])===3);
            assert(pair([])===0&&pair([2])===2&&pair([2,3])===5&&pair([2,3,4])===5);
            assert(three([1,2])===undefined&&three([1,2,3])===3);
            function owned(a){var [x,y]=a;$262.gc();return x===y&&x.value===9;}
            var object={value:9};assert(owned([object,object]));
        ; checkEval('passed', "passed");

;__ce.end(undefined);

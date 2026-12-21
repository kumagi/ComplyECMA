/*---
description: lumen bytecode::array_destructure::tests::explicit_undefined_and_skipped_elements_stay_distinct_from_holes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('dense destructure');} 
            function pair(a){var [x,y]=a;return x===undefined&&y===3;}
            function skip(a){var [x,,z]=a;return x+z;}
            assert(pair([undefined,3]));assert(pair([,3]));
            assert(skip([2,99,3])===5);
            var reads=0,a=[2,99,3];
            Object.defineProperty(a,'1',{get:function(){reads++;return 99;}});
            assert(skip(a)===5&&reads===1);
            ; checkEval('passed', "passed");

;__ce.end(undefined);

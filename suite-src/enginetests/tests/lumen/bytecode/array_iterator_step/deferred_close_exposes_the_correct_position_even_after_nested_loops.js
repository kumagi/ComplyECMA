/*---
description: lumen bytecode::array_iterator_step::tests::deferred_close_exposes_the_correct_position_even_after_nested_loops
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('iterator yielded step');} 
            var proto=Object.getPrototypeOf([].values()), next=proto.next, log='';
            function scan(a,b,fail) {
                outer: for(var x of a) {
                    for(var y of b) {
                        proto.return=function(){log+=next.call(this).value;return {};};
                        if(fail)throw 'body';
                        break outer;
                    }
                }
            }
            scan([1,2],[3,4],false);
            var error;try{scan([5,6],[7,8],true);}catch(e){error=e;}
            delete proto.return;
            assert(log==='4286'&&error==='body');
        ; checkEval('passed', "passed");

;__ce.end(undefined);

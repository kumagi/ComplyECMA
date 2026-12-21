/*---
description: lumen bytecode::array_iterator_step::tests::close_after_getter_fallback_uses_the_advanced_iterator
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('iterator yielded step');} 
            var proto=Object.getPrototypeOf([].values()), next=proto.next;
            var reads=0, closed=0, remaining;
            function scan(a) {
                for (const row of a) {
                    if (row === 1) {
                        Object.defineProperty(a, 1, {get(){reads++;return 2;}});
                        proto.next=function(){throw 'replacement';};
                        proto.return=function(){closed++;remaining=next.call(this).value;return {};};
                    } else break;
                }
            }
            scan([1,0,3]);
            proto.next=next;
            delete proto.return;
            assert(reads===1 && closed===1 && remaining===3);
        ; checkEval('passed', "passed");

;__ce.end(undefined);

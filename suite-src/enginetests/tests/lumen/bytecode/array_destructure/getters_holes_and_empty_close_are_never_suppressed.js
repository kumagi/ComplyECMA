/*---
description: lumen bytecode::array_destructure::tests::getters_holes_and_empty_close_are_never_suppressed
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('dense destructure');} 
            function empty(a){var []=a;return 1;}
            function pair(a){var [x,y]=a;return x+y;}
            function three(a){var [x,y,z]=a;return z;}
            assert(pair([2,3])===5);
            var proto=Object.getPrototypeOf([].values()),closed=0;
            Object.defineProperty(proto,'return',{get:function(){closed++;return undefined;},configurable:true});
            assert(empty([])===1&&closed===1);
            assert(pair([2,3])===5&&closed===2);
            assert(three([2,3])===undefined&&closed===2);
            delete proto.return;
            var oldNext=proto.next,reads=0;
            Object.defineProperty(proto,'next',{get:function(){reads++;return oldNext;},configurable:true});
            assert(empty([])===1&&reads===1);
            Object.defineProperty(proto,'next',{value:oldNext,writable:true,configurable:true});
            var a=[2,3],iterator=Array.prototype[Symbol.iterator];
            Object.defineProperty(a,Symbol.iterator,{get:function(){reads++;return iterator;}});
            assert(pair(a)===5&&reads===2);
            a=[,3];var parent=Object.create(Array.prototype);
            Object.defineProperty(parent,'0',{get:function(){reads++;return 5;}});Object.setPrototypeOf(a,parent);
            assert(pair(a)===8&&reads===3);
        ; checkEval('passed', "passed");

;__ce.end(undefined);

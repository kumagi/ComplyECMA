/*---
description: lumen bytecode::array_destructure::tests::foreign_intrinsics_and_invalid_close_keep_original_identity
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(v){if(!v)throw new Error('dense destructure');} 
            function pair(a){var [x,y]=a;return x+y;}
            assert(pair([2,3])===5);
            var realm=$262.createRealm(),foreign=realm.global.Array(2,3);
            assert(pair(foreign)===5);
            var localIterator=Array.prototype[Symbol.iterator];
            Array.prototype[Symbol.iterator]=realm.global.Array.prototype[Symbol.iterator];
            assert(pair([2,3])===5);
            Array.prototype[Symbol.iterator]=localIterator;
            $262.gc();assert(pair([2,3])===5);
            var proto=Object.getPrototypeOf([].values()),closed=0;
            proto.return=function(){closed++;return 0;};
            var threw=false;try{pair([2,3]);}catch(e){threw=e.name==='TypeError';}
            assert(threw&&closed===1);delete proto.return;
            ; checkEval('passed', "passed");

;__ce.end(undefined);

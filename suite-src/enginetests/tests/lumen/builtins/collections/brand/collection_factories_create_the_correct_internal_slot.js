/*---
description: lumen builtins::collections::brand::tests::collection_factories_create_the_correct_internal_slot
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function assert(x) {if(!x)throw new Error('assertion');} function rejects(f) {let yes=false;try{f();}catch(e){yes=e instanceof TypeError;}assert(yes);} function drive() {
            const grouped=Map.groupBy([1,2,3],v=>v%2);
            assert(Reflect.ownKeys(grouped).length===0 && grouped.get(1).join(',')==='1,3');
            grouped.__ck='Set';assert(grouped.get(0)[0]===2);
            rejects(()=>Set.prototype.has.call(grouped,1));
            const a=new Set([1,2]),b=new Set([2,3]);
            for(const name of ['union','intersection','difference','symmetricDifference']) {
                const result=a[name](b);assert(Reflect.ownKeys(result).length===0);
                result.__ck='Map';assert(result.add(17)===result && result.has(17));
                rejects(()=>Map.prototype.has.call(result,17));
                result.clear();assert(result.add(18)===result && result.has(18));
            }
        } drive();checkEval('passed', "passed");

;__ce.end(undefined);

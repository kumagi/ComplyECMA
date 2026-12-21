/*---
description: lumen tests::iterator_concat_return_closes_inner
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var closed=false;
            var inner={ next(){ return {done:false, value:1}; }, return(){ closed=true; return {}; }, [Symbol.iterator](){ return this; } };
            var it=Iterator.concat(inner);
            it.next();
            it.return();
            closed
;

            var it=Iterator.concat([1,2,3]);
            it.next(); it.return();
            checkEval(it.next().done, "true");
        

;__ce.end(undefined);

/*---
description: lumen tests::iterator_eager_close_on_found_propagates
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var src={ i:0, next(){ return {done:false, value:++this.i}; }, return(){ throw new RangeError(); } };
            var caught='no';
            try { Iterator.from(src).some(x=>x===2); } catch(e){ caught=e.constructor.name; }
            caught
;
checkEval([1,2,3,4].values().some(x=>x===3), "true");
checkEval([1,2,3,4].values().find(x=>x>2), "3");

;__ce.end(undefined);

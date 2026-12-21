/*---
description: lumen tests::iterator_take_exhaustion_closes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var src={ next(){return{done:false,value:1};}, return(){ throw new RangeError('r'); } };
            var caught='no';
            try { Iterator.from(src).take(0).next(); } catch(e){ caught=e.constructor.name; }
            caught
;
checkEval([1,2,3].values().take(2).toArray().length, "2");

;__ce.end(undefined);

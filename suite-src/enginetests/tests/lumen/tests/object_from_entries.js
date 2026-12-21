/*---
description: lumen tests::object_from_entries
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.fromEntries([['a',1],['b',2]]).b
;

            var triggered=false;
            Object.defineProperty(Object.prototype, 'p', {configurable:true, set(){triggered=true;}});
            var o=Object.fromEntries([['p', 1]]);
            delete Object.prototype.p;
            checkEval([o.p, triggered].join(','), "1,false");
        

;__ce.end(undefined);

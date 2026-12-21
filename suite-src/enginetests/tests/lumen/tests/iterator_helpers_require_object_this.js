/*---
description: lumen tests::iterator_helpers_require_object_this
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try{Iterator.prototype.map.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}
;
try{Iterator.prototype.filter.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}
;
try{Iterator.prototype.take.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}
;
try{Iterator.prototype.drop.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}
;
try{Iterator.prototype.flatMap.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}
;
try{Iterator.prototype.forEach.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}
;
try{Iterator.prototype.reduce.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}
;
try{Iterator.prototype.some.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}
;
try{Iterator.prototype.every.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}
;
try{Iterator.prototype.find.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}
;
checkEval((0, eval)("try{Iterator.prototype.toArray.call(5, ()=>{}); 'no'}catch(e){e.constructor.name}"), "TypeError");

;__ce.end(undefined);

/*---
description: lumen tests::array_iteration_uses_toobject_receiver
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Boolean.prototype[0]=true;Boolean.prototype.length=1;String(Array.prototype.map.call(false,function(v,i,o){return o instanceof Boolean}))
;
checkEval((0, eval)("try{[].find(1);'no'}catch(e){e.constructor.name}"), "TypeError");

;__ce.end(undefined);

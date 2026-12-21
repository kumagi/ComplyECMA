/*---
description: lumen tests::throw_type_error_intrinsic
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=(function(){'use strict';return arguments})(); var d=Object.getOwnPropertyDescriptor(a,'callee'); typeof d.get+','+(d.get===d.set)+','+d.configurable
;
var T=Object.getOwnPropertyDescriptor((function(){'use strict';return arguments})(),'callee').get; checkEval(T.name+','+T.length+','+Object.isExtensible(T), ",0,false");
checkEval((0, eval)("var T=Object.getOwnPropertyDescriptor((function(){'use strict';return arguments})(),'callee').get; try{T();'no'}catch(e){e.constructor.name}"), "TypeError");

;__ce.end(undefined);

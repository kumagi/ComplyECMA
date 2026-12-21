/*---
description: lumen tests::array_length_shrink_stops_at_non_configurable
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=[0,1]; Object.defineProperty(a,'1',{configurable:false}); try{Object.defineProperty(a,'length',{value:1});'no'}catch(e){e.constructor.name}
;
var a=[0,1]; Object.defineProperty(a,'1',{configurable:false}); try{a.length=1;}catch(e){} checkEval(a.length, "2");
var a=[1,2,3,4]; a.length=2; checkEval(a.join(','), "1,2");

;__ce.end(undefined);

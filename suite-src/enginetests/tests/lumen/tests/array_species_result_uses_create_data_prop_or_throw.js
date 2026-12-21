/*---
description: lumen tests::array_species_result_uses_create_data_prop_or_throw
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=[1,2,3];a.constructor={[Symbol.species]:function(){var o=[];Object.preventExtensions(o);return o}};try{a.map(x=>x);'no'}catch(e){e.constructor.name}
;
var a=[1,2,3];a.constructor={[Symbol.species]:function(){var o=[];Object.preventExtensions(o);return o}};try{a.filter(x=>true);'no'}catch(e){e.constructor.name}
;
var a=[1,2,3];a.constructor={[Symbol.species]:function(){var o=[];Object.preventExtensions(o);return o}};try{a.splice(0,1);'no'}catch(e){e.constructor.name}
;
checkEval((0, eval)("var a=[1,2,3];a.constructor={[Symbol.species]:function(){var o=[];Object.preventExtensions(o);return o}};try{a.concat([4]);'no'}catch(e){e.constructor.name}"), "TypeError");

;__ce.end(undefined);

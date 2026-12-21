/*---
description: lumen tests::array_flat_flatmap_species_and_throw
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,[2,[3]]].flat().join(',')
;
checkEval([1,[2,[3]]].flat(2).join(','), "1,2,3");
checkEval([1,2].flatMap(function(x){return [x,x*2]}).join(','), "1,2,2,4");
checkEval([1,[2]].flat(Infinity).length, "2");
checkEval((0, eval)("var a=[1];a.constructor={[Symbol.species]:function(){var o=[];Object.preventExtensions(o);return o}};try{a.flat();'no'}catch(e){e.constructor.name}"), "TypeError");

;__ce.end(undefined);

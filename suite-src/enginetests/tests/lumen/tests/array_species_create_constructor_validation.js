/*---
description: lumen tests::array_species_create_constructor_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=[1];a.constructor=null;try{a.map(x=>x);'no'}catch(e){e.constructor.name}
;
var a=[1];a.constructor=42;try{a.filter(x=>true);'no'}catch(e){e.constructor.name}
;
var a=[1,2];a.constructor={[Symbol.species]:null};checkEval(a.map(x=>x).length, "2");
var a=[1,2];a.constructor=undefined;checkEval(a.map(x=>x+1).join(','), "2,3");

;__ce.end(undefined);

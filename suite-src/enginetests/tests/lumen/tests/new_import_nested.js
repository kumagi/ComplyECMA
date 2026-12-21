/*---
description: lumen tests::new_import_nested
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function mk(){ return function(){this.x=4} } new (mk())().x
;
function F(){this.y=2} checkEval(new F().y, "2");

;__ce.end(undefined);

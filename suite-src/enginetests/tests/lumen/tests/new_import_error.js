/*---
description: lumen tests::new_import_error
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function F(){this.x=1} checkEval(new F().x, "1");

;__ce.end(undefined);

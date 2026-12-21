/*---
description: lumen tests::dataview_index_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var d=new DataView(new ArrayBuffer(8)); d.setInt32(0,42); d.getInt32(0)
;
var a=[1,2]; Object.freeze(a); checkEval(Object.isFrozen(a), "true");

;__ce.end(undefined);

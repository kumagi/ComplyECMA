/*---
description: lumen tests::packed_elements_do_not_duplicate_far_index_entries
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=[0,1,2,3,4,5,6,7]; a[300]=1; for(var i=8;i<300;i++)a[i]=i; a[300]=2; delete a[300]; var keys=Reflect.ownKeys(a).filter(k=>k==='300').length; checkEval([300 in a,keys,a.length].join('|'), "false|0|301");

;__ce.end(undefined);

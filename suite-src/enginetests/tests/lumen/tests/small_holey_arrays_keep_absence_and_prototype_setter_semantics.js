/*---
description: lumen tests::small_holey_arrays_keep_absence_and_prototype_setter_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a=new Array(4); [a.length,0 in a,Object.hasOwn(a,0),Object.keys(a).length,a[0]].join('|')
;
var seen=0; Object.defineProperty(Array.prototype,'0',{set(v){seen=v},configurable:true}); var a=new Array(4); a[0]=7; var out=[seen,Object.hasOwn(a,0),a.length].join('|'); delete Array.prototype[0]; checkEval(out, "7|false|4");
var a=new Array(4); a[3]=9; a[0]=2; delete a[3]; checkEval([a.length,a[0],3 in a,Object.keys(a).join(',')].join('|'), "4|2|false|0");
var a=new Array(4); a.length=2; a.length=4; checkEval([2 in a,3 in a,a.length].join('|'), "false|false|4");
var a=new Array(4); Object.preventExtensions(a); a[0]=1; checkEval([Object.hasOwn(a,0),a.length].join('|'), "false|4");

;__ce.end(undefined);

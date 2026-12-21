/*---
description: lumen tests::array_concat_slice_holes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,,3].concat([4]).hasOwnProperty(1)
;
checkEval([1,,3].slice().hasOwnProperty(1), "false");
checkEval([1,,3].concat([4]).length, "4");
checkEval([1,2].concat(3,[4,5]).join(','), "1,2,3,4,5");
var o={length:2,0:'a',1:'b',[Symbol.isConcatSpreadable]:true};checkEval([].concat(o).join(','), "a,b");
var a=[1,2];a[Symbol.isConcatSpreadable]=false;checkEval([].concat(a).length, "1");
checkEval([1,2,3].slice(1).join(','), "2,3");

;__ce.end(undefined);

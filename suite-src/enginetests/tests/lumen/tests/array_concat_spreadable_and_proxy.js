/*---
description: lumen tests::array_concat_spreadable_and_proxy
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[1,2].concat([3,4],5).join(',')
;
checkEval([1].concat(new Proxy([2,3],{})).length, "3");
var o={length:2,0:'a',1:'b'}; o[Symbol.isConcatSpreadable]=true; checkEval([].concat(o).join(','), "a,b");
var a=[1,2]; a[Symbol.isConcatSpreadable]=false; checkEval([].concat(a).length, "1");

;__ce.end(undefined);

/*---
description: lumen tests::sparse_array_holes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var c=0; [1,,3].forEach(()=>c++); c
;
var a=[1,,3].map(x=>x*2); checkEval(a.length+','+(1 in a)+','+a[0]+','+a[2], "3,false,2,6");
checkEval([1,,3].filter(()=>true).length, "2");
checkEval([1,,3].every(x=>x>0), "true");
checkEval([1,,3].some(x=>x===undefined), "false");
checkEval([1,2,3].map(x=>x*2).join(','), "2,4,6");
});

testCase(1, function () {
checkThrows("TypeError", function () {
[1,2,3].forEach(5)
});
});

;__ce.end(undefined);

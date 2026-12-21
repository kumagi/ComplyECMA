/*---
description: lumen tests::array_flat_flatmap_holes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
[1,2,3].flatMap(x=>[x,x*10]).join(',')
;
var c=0; [1,,3].flatMap(x=>{c++;return x;}); checkEval(c, "2");
checkEval([1,[2,[3]]].flat().join(','), "1,2,3");
checkEval([1,[2,[3]]].flat(2).join(','), "1,2,3");
});

testCase(1, function () {
checkThrows("TypeError", function () {
[1].flatMap(5)
});
});

;__ce.end(undefined);

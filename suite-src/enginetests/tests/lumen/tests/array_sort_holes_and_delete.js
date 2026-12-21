/*---
description: lumen tests::array_sort_holes_and_delete
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a=[3,,1,undefined]; a.sort(); [a.join(','), a.length, a.hasOwnProperty(3)].join('|')
;
var a=[3,undefined,1]; a.sort((x,y)=>x-y); checkEval(a.join(','), "1,3,");
});

testCase(1, function () {
checkThrows("TypeError", function () {
[1,2].sort({})
});
});

;__ce.end(undefined);

/*---
description: lumen tests::set_operations_spec
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
[...new Set([1,2,3]).union(new Set([3,4]))].join(',')
;
checkEval([...new Set([1,2,3]).intersection(new Set([2,3,4]))].join(','), "2,3");
checkEval([...new Set([1,2,3]).difference(new Set([2]))].join(','), "1,3");
checkEval([...new Set([1,2]).symmetricDifference(new Set([2,3]))].join(','), "1,3");
checkEval(new Set([1,2]).isSubsetOf(new Set([1,2,3])), "true");
checkEval(new Set([1,2,3]).isSubsetOf(new Set([1,2])), "false");
checkEval(new Set([1,2]).isDisjointFrom(new Set([3,4])), "true");
});

testCase(1, function () {
checkThrows("RangeError", function () {
new Set([1]).union({size:-1, has(){}, keys(){}})
});
});

;__ce.end(undefined);

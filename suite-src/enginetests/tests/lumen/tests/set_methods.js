/*---
description: lumen tests::set_methods
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
[...new Set([1,2,3]).union(new Set([3,4]))].join(',')
;
checkEval([...new Set([1,2,3]).intersection(new Set([2,3,4]))].join(','), "2,3");
checkEval([...new Set([1,2,3]).difference(new Set([2,3]))].join(','), "1");
checkEval([...new Set([1,2,3]).symmetricDifference(new Set([3,4]))].join(','), "1,2,4");
checkEval(new Set([1,2]).isSubsetOf(new Set([1,2,3])), "true");
checkEval(new Set([1,2,4]).isSubsetOf(new Set([1,2,3])), "false");
checkEval(new Set([1,2,3]).isSupersetOf(new Set([1,2])), "true");
checkEval(new Set([1,2]).isDisjointFrom(new Set([3,4])), "true");
checkEval(new Set([1,2]).isDisjointFrom(new Set([2,3])), "false");
checkEval(new Set([1,2,3]).union(new Set([3,4])) instanceof Set, "true");
});

testCase(1, function () {
checkThrows("TypeError", function () {
new Set([1]).union(5)
});
});

;__ce.end(undefined);

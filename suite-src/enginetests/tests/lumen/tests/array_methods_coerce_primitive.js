/*---
description: lumen tests::array_methods_coerce_primitive
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
Boolean.prototype[0]=true;Boolean.prototype.length=1;Array.prototype.lastIndexOf.call(true,true)
;
checkEval(Array.prototype.indexOf.call('abc','b'), "1");
checkEval(Array.prototype.join.call('abc','-'), "a-b-c");
var s='';Array.prototype.forEach.call('ab',c=>s+=c);checkEval(s, "ab");
checkEval(Array.prototype.map.call('ab',c=>c.toUpperCase()).join(''), "AB");
});

testCase(1, function () {
checkThrows("TypeError", function () {
Array.prototype.indexOf.call(null,1)
});
});

;__ce.end(undefined);

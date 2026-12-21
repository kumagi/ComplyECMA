/*---
description: lumen tests::ta_index_properties
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a=new Int8Array(3); Object.defineProperty(a,'0',{value:7,writable:true,enumerable:true,configurable:true}); a[0]
;
var a=new Int8Array(3); var d=Object.getOwnPropertyDescriptor(a,'0'); checkEval(d.value+','+d.writable+','+d.enumerable+','+d.configurable, "0,true,true,true");
checkEval(new Int8Array(3).hasOwnProperty('0'), "true");
checkEval(new Int8Array([1,2,3]).hasOwnProperty('5'), "false");
checkEval(Object.getOwnPropertyNames(new Int8Array(3)).join(','), "0,1,2");
Object.getOwnPropertyDescriptor(new Int8Array(3),'5')
;
var a=new Int8Array([1,2,3]); checkEval(a.length+','+a.byteLength, "3,3");
});

testCase(1, function () {
checkThrows("TypeError", function () {
Object.defineProperty(new Int8Array(3),'5',{value:1})
});
});

;__ce.end(undefined);

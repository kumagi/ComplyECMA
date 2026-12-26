/*---
description: ssrlive/javascript builtin_functions::test_object_create
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let obj = Object.create(null); obj.a = 1; checkEval(obj.a, "1");
});

testCase(1, function () {
let proto = {inherited: 'yes'}; let obj = Object.create(proto); obj.own = 'mine'; checkEval(obj.inherited + obj.own, "yesmine");
});

testCase(2, function () {
let obj = Object.create({}, {prop: {value: 42}}); checkEval(obj.prop, "42");
});

;__ce.end(undefined);

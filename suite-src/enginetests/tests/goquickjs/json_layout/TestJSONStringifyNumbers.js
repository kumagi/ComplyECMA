/*---
description: go-quickjs TestJSONStringifyNumbers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify([0, -0, 1, -1, 9, 10, 99, 100, 101, 999, 1000, 12345, 1234567, 99999999, 100000000, 4294967296]), "[0,0,1,-1,9,10,99,100,101,999,1000,12345,1234567,99999999,100000000,4294967296]");
});

testCase(1, function () {
checkEval(JSON.stringify([9007199254740991, -9007199254740991, 9007199254740992, 1e21, 1e20, 123456789012345680000]), "[9007199254740991,-9007199254740991,9007199254740992,1e+21,100000000000000000000,123456789012345680000]");
});

testCase(2, function () {
checkEval(JSON.stringify([0.5, -0.5, 1.25, 20.5, 0.1, 0.2, 0.1 + 0.2, 1.005, 100.01, 0.000001, 0.0000001, 123.456, 999999999.5, 1000000000.5]), "[0.5,-0.5,1.25,20.5,0.1,0.2,0.30000000000000004,1.005,100.01,0.000001,1e-7,123.456,999999999.5,1000000000.5]");
});

testCase(3, function () {
checkEval(JSON.stringify([NaN, Infinity, -Infinity, 5e-324, 1.7976931348623157e308]), "[null,null,null,5e-324,1.7976931348623157e+308]");
});

testCase(4, function () {
var a = []; for (var i = 1; i < 2000; i++) a.push(i / 8, i / 100, i * 1.1); var t = JSON.stringify(a), b = JSON.parse(t), ok = true;
		  for (var i = 0; i < a.length; i++) ok = ok && a[i] === b[i] && String(a[i]) === String(b[i]);
		  checkEval(ok + "," + (t === "[" + a.join(",") + "]"), "true,true");
});

testCase(5, function () {
(function () {return (0, eval)("JSON.stringify([0, -0, 1, -1, 9, 10, 99, 100, 101, 999, 1000, 12345, 1234567, 99999999, 100000000, 4294967296])");})()
;
checkEval((function () {return (0, eval)("JSON.stringify([9007199254740991, -9007199254740991, 9007199254740992, 1e21, 1e20, 123456789012345680000])");})(), "[9007199254740991,-9007199254740991,9007199254740992,1e+21,100000000000000000000,123456789012345680000]");
checkEval((function () {return (0, eval)("JSON.stringify([0.5, -0.5, 1.25, 20.5, 0.1, 0.2, 0.1 + 0.2, 1.005, 100.01, 0.000001, 0.0000001, 123.456, 999999999.5, 1000000000.5])");})(), "[0.5,-0.5,1.25,20.5,0.1,0.2,0.30000000000000004,1.005,100.01,0.000001,1e-7,123.456,999999999.5,1000000000.5]");
checkEval((function () {return (0, eval)("JSON.stringify([NaN, Infinity, -Infinity, 5e-324, 1.7976931348623157e308])");})(), "[null,null,null,5e-324,1.7976931348623157e+308]");
checkEval((function () {return (0, eval)("var a = []; for (var i = 1; i < 2000; i++) a.push(i / 8, i / 100, i * 1.1); var t = JSON.stringify(a), b = JSON.parse(t), ok = true;\n\t\t  for (var i = 0; i < a.length; i++) ok = ok && a[i] === b[i] && String(a[i]) === String(b[i]);\n\t\t  ok + \",\" + (t === \"[\" + a.join(\",\") + \"]\")");})(), "true,true");
});

;__ce.end(undefined);

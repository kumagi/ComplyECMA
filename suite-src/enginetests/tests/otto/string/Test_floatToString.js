/*---
description: otto string::Test_floatToString
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(-1234567890)
;
checkEval(-+String(-(-1234567890)), "-1234567890");
checkEval(String(-1e128), "-1e+128");
checkEval(String(0.12345), "0.12345");
checkEval(String(-0.00000012345), "-1.2345e-7");
checkEval(String(0.0000012345), "0.0000012345");
checkEval(String(1000000000000000000000), "1e+21");
checkEval(String(1e21), "1e+21");
checkEval(String(1E21), "1e+21");
checkEval(String(-1000000000000000000000), "-1e+21");
checkEval(String(-1e21), "-1e+21");
checkEval(String(-1E21), "-1e+21");
checkEval(String(0.0000001), "1e-7");
checkEval(String(1e-7), "1e-7");
checkEval(String(1E-7), "1e-7");
checkEval(String(-0.0000001), "-1e-7");
checkEval(String(-1e-7), "-1e-7");
checkEval(String(-1E-7), "-1e-7");

;__ce.end(undefined);

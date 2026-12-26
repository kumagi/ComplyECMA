/*---
description: otto global::Test_parseFloat
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
parseFloat("0")
;
checkEval(parseFloat("11"), "11");
checkEval(parseFloat(" 11"), "11");
checkEval(parseFloat("11 "), "11");
checkEval(parseFloat(" 11 "), "11");
checkEval(parseFloat(" 11\n"), "11");
checkEval(parseFloat(" 11\n", 16), "11");
checkEval(parseFloat("11.1"), "11.1");
checkEval(parseFloat("Xyzzy"), "NaN");
checkEval(parseFloat(" 0x11\n", 16), "0");
checkEval(parseFloat("0x0a"), "0");
checkEval(parseFloat("0x0aXyzzy"), "0");
checkEval(parseFloat("Infinity"), "Infinity");
checkEval(parseFloat("infinity"), "NaN");
checkEval(parseFloat("0x"), "0");
checkEval(parseFloat("11x"), "11");
checkEval(parseFloat("Infinity1"), "Infinity");
checkEval(parseFloat("-Infinity") === -Infinity, "true");
checkEval(parseFloat("1e999"), "Infinity");
checkEval(parseFloat("-1e999") === -Infinity, "true");
checkEval(parseFloat(".5"), "0.5");
checkEval(parseFloat("-.5e1x"), "-5");
checkEval(parseFloat("1.5e"), "1.5");
checkEval(parseFloat("1.5e+"), "1.5");
checkEval(parseFloat("1.5e+2.5"), "150");
checkEval(parseFloat("."), "NaN");
checkEval(parseFloat("+"), "NaN");
checkEval(parseFloat("e5"), "NaN");
checkEval(parseFloat(new Array(100001).join("1") + "x"), "Infinity");
checkEval(parseFloat.length === 1, "true");
checkEval(parseFloat.prototype === undefined, "true");

;__ce.end(undefined);

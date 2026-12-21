/*---
description: go-quickjs TestBigIntFromStrings
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([String(BigInt("0x10")), String(BigInt("0b101")), String(BigInt("0o17")),
		   String(BigInt("017")), String(BigInt(" 12 ")), String(BigInt("")),
		   String(BigInt("-12")), String(BigInt("+12"))].join(","), "16,5,15,17,12,0,-12,12");
});

testCase(1, function () {
checkEval((0, eval)("try { BigInt(\"0x1_0\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(2, function () {
checkEval((0, eval)("try { BigInt(\"1_0\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("try { BigInt(\"-0x10\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("try { BigInt(\"1n\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("try { BigInt(\"0x\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval(String(1_000n), "1000");
});

testCase(7, function () {
checkEval(String(0x1_0n), "16");
});

testCase(8, function () {
checkEval([1n == " 1 ", 1n == "0x1", 1n == "1_0", 10n == "1_0", 1n < " 2 ",
		   2n > "1", 1n < "x"].join(","), "true,true,false,false,true,true,false");
});

testCase(9, function () {
checkEval((0, eval)("try { BigInt.asIntN(0, 1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(10, function () {
checkEval((0, eval)("try { BigInt.asUintN(0, 1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(11, function () {
checkEval([String(BigInt.asIntN(3, 10n)), String(BigInt.asUintN(3, 10n)),
		   String(BigInt.asIntN(0, 10n))].join(","), "2,2,0");
});

testCase(12, function () {
checkEval(String(BigInt.asIntN(3, "10")), "2");
});

;__ce.end(undefined);

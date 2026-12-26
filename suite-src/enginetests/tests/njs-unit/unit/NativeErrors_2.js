/*---
description: njs unit::NativeErrors_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval(evalText("try { throw null } catch (e) { } finally { }"), "undefined");
});

testCase(3, function () {
var a = 0; try { a = 5 } finally { a++ } checkEval(a, "6");
});

testCase(6, function () {
function f(a) {   if (a > 1) return f(a - 1);   throw 9; return a }var a = 0; try { a = f(5); a++ } catch(e) { a = e } checkEval(a, "9");
});

testCase(7, function () {
var a; try { try { throw 5 } catch (e) { a = e } throw 3 }       catch(x) { a += x } checkEval(a, "8");
});

testCase(8, function () {
checkThrows("SyntaxError", "throw\nnull");
});

testCase(11, function () {
checkThrows("SyntaxError", "try\n {\n continue; } catch(e) {}");
});

testCase(12, function () {
checkThrows("SyntaxError", "var a = 1; switch (a) {default:  try\n {\n continue; }   catch(e) {}}");
});

testCase(13, function () {
checkThrows("SyntaxError", "try\n {\n break; } catch(e) {}");
});

testCase(14, function () {
checkThrows("SyntaxError", "try\n { }\n catch(e) {continue;}");
});

;__ce.end(undefined);

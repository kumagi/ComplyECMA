/*---
description: njs unit::NativeErrors
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
var a; try { throw null } catch (e) { a = e } checkEval(a, "null");
});

testCase(2, function () {
var a; try { throw Error('e') } catch (e) { a = e.message } checkEval(a, "e");
});

testCase(6, function () {
checkThrows("SyntaxError", "try { throw null } catch (null) { throw e }");
});

testCase(7, function () {
checkThrows("TypeError", function () {
'a'.f()
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
1..f()
});
});

testCase(9, function () {
checkThrows("SyntaxError", "try {}");
});

testCase(10, function () {
checkThrows("SyntaxError", "try{}catch(a[]");
});

testCase(11, function () {
checkThrows("TypeError", function () {
function f(a) {return a;}; function thrower() {throw TypeError('Oops')}; f(thrower())
});
});

testCase(12, function () {
var a = 0; try { a = 5 }catch (e) { a = 9 } finally { a++ } checkEval(a, "6");
});

testCase(13, function () {
var a = 0; try { throw 3 }catch (e) { a = e } finally { a++ } checkEval(a, "4");
});

;__ce.end(undefined);

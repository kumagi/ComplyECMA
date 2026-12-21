/*---
description: go-quickjs TestFinallyCompletionValues
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(eval('99; do { -99; try { 39 } catch (e) { -1 } finally { 42; break; -2 }; } while (false);'), "42");
});

testCase(1, function () {
checkEval(String(eval('99; do { -99; try { 39 } catch (e) { -1 } finally { break; -2 }; } while (false);')), "undefined");
});

testCase(2, function () {
checkEval(String(eval('99; do { -99; try { [].x.x } catch (e) { -1 } finally { break; -3 }; -77 } while (false);')), "undefined");
});

testCase(3, function () {
checkEval(eval('99; do { -99; try { 39 } catch (e) { -1 } finally { 42; continue; -3 }; } while (false);'), "42");
});

testCase(4, function () {
checkEval(eval('1; try { 2 } finally { 3 }'), "2");
});

testCase(5, function () {
checkEval(eval('1; try { throw 0 } catch (e) { 2 } finally { 3 }'), "2");
});

testCase(6, function () {
checkEval(String(eval('1; try { 2 } finally { }')), "2");
});

testCase(7, function () {
checkEval(eval('99; try { 39 } finally { out: { break out; } }'), "39");
});

testCase(8, function () {
checkEval(eval('for (var j = 0; j < 2; j++) { try { 3; break } finally { 9 } }'), "3");
});

testCase(9, function () {
checkEval(eval('L: for (var j = 0; j < 2; j++) { try { 3; continue L } finally { 9 } }'), "3");
});

testCase(10, function () {
checkEval(eval('for (var j = 0; j < 2; j++) { try { 3 } finally { 9; break } }'), "9");
});

;__ce.end(undefined);

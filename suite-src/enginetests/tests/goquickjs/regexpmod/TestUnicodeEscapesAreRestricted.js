/*---
description: go-quickjs TestUnicodeEscapesAreRestricted
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\$/u.test(\\\"$\\\")\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(1, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\//u.test(\\\"/\\\")\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(2, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\{/u.test(\\\"{\\\")\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(3, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\ /u.test(\\\" \\\")\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\-/u.test(\\\"-\\\")\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\_/u.test(\\\"_\\\")\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\@/u.test(\\\"@\\\")\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(7, function () {
checkEval((0, eval)("try { String(eval(\"/[\\\\-]/u.test(\\\"-\\\")\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(8, function () {
checkEval((0, eval)("try { String(eval(\"/[\\\\-]/v.test(\\\"-\\\")\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(9, function () {
checkEval((0, eval)("try { String(eval(\"/[\\\\\\u0026]/v.test(\\\"\\u0026\\\")\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(10, function () {
checkEval((0, eval)("try { String(eval(\"/[\\\\@]/v.test(\\\"@\\\")\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(11, function () {
checkEval((0, eval)("try { String(eval(\"/[\\\\@]/u.test(\\\"@\\\")\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(12, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\ /.test(\\\" \\\")\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(13, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\@/.test(\\\"@\\\")\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(14, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\0/u.test(\\\"\\\\0\\\")\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(15, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\00/u.test(\\\"\\\\0\\\")\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(16, function () {
checkEval((0, eval)("try { String(eval(\"/\\\\00/.test(\\\"\\\\0\\\")\")) } catch (e) { e.constructor.name }"), "true");
});

;__ce.end(undefined);

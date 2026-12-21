/*---
description: go-quickjs TestExceptions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { throw 1; } catch (e) { e }"), "1");
});

testCase(1, function () {
checkEval((0, eval)("try { throw new Error('boom'); } catch (e) { e.message }"), "boom");
});

testCase(2, function () {
checkEval((0, eval)("try { null.x; } catch (e) { 'caught' }"), "caught");
});

testCase(3, function () {
checkEval((0, eval)("try { undefinedVariable; } catch (e) { e.name }"), "ReferenceError");
});

testCase(4, function () {
checkEval((0, eval)("try { throw 1; } catch { 'ok' }"), "ok");
});

;__ce.end(undefined);

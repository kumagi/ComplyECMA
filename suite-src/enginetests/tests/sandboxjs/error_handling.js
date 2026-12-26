/*---
description: SandboxJS error_handling
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
try {a.x.a} catch {return 1}; return 2
})(), "1");
});

testCase(1, function () {
checkEval((function () {
try { throw new Error('test'); } catch { return 'caught'; }
})(), "caught");
});

testCase(2, function () {
checkEval((function () {
let x = 0; try { x = 1; } finally { x = 2; } return x;
})(), "2");
});

testCase(3, function () {
checkEval((function () {
let x = 0; try { throw new Error(); } catch(e) { x = 1; } finally { x = 2; } return x;
})(), "2");
});

testCase(4, function () {
checkEval((function () {
let x = 0; try { x = 1; } finally { x += 10; } return x;
})(), "11");
});

testCase(5, function () {
checkEval((function () {
let x = 0; try { throw new Error("test"); } catch(e) { x = 5; } finally { x *= 2; } return x;
})(), "10");
});

testCase(6, function () {
checkEval((function () {
try { return 1; } finally { return 2; }
})(), "2");
});

testCase(7, function () {
checkEval((function () {
let x = 0; try { return 10; } finally { x = 5; } return x;
})(), "10");
});

testCase(8, function () {
checkEval((function () {
try { throw new Error("test"); } catch(e) { return e.message; } finally { let y = 1; }
})(), "test");
});

testCase(9, function () {
checkEval((function () {
let result = ""; try { result += "a"; } catch(e) { result += "b"; } finally { result += "c"; } return result;
})(), "ac");
});

testCase(10, function () {
checkEval((function () {
let result = ""; try { throw new Error(); } catch(e) { result += "b"; } finally { result += "c"; } return result;
})(), "bc");
});

testCase(11, function () {
checkEval((function () {
function testFn1() { try { return "try"; } finally { } } return testFn1();
})(), "try");
});

testCase(12, function () {
checkEval((function () {
function testFn2() { try { throw new Error("err"); } catch(e) { return "catch"; } finally { } } return testFn2();
})(), "catch");
});

testCase(13, function () {
checkEval((function () {
let x = 0; try { } finally { x = 1; } return x;
})(), "1");
});

;__ce.end(undefined);

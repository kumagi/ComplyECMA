/*---
description: go-quickjs TestSwitchDeadZone
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r; switch (1) { case 0: let y = 1; break; case 1: try { y } catch (e) { r = e.constructor.name } } checkEval(r, "ReferenceError");
});

testCase(1, function () {
checkEval((0, eval)("try { (() => { switch (2) { case 1: let a = 5; case 2: return typeof a } })() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(2, function () {
checkEval((0, eval)("try { (() => { switch (2) { case 1: let a = 5; case 2: return (() => a)() } })() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(3, function () {
checkEval((0, eval)("try { (() => { switch (2) { case 1: let a = 5; case 2: a = 3; return a } })() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(4, function () {
var r = []; for (var i = 0; i < 3; i++) switch (i) { case 0: let v = "zero"; r.push(v); break; default: try { r.push(v) } catch (e) { r.push(e.constructor.name) } } checkEval(r.join(), "zero,ReferenceError,ReferenceError");
});

testCase(5, function () {
checkEval((0, eval)("try { (() => { switch (1) { case 0: class K {} case 1: return typeof K } })() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(6, function () {
checkEval((() => { switch (1) { case 1: const c = 1; try { c = 2 } catch (e) { return e.constructor.name + c } } })(), "TypeError1");
});

testCase(7, function () {
checkEval((() => { switch (1) { case 1: let a = 5; a++; return a + (() => a)() } })(), "12");
});

testCase(8, function () {
checkEval((() => { switch (0) { case 0: class K {} return typeof K } })(), "function");
});

;__ce.end(undefined);

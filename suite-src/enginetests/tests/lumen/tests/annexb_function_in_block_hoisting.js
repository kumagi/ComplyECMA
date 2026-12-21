/*---
description: lumen tests::annexb_function_in_block_hoisting
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r; (function() { eval('r = [typeof f]; { function f() {} } r.push(typeof f);'); }()); r.join(',')
;
var r; (function() { eval('{ function f() { r = [typeof f]; f = 123; r.push(f); return 1; } }f(); f();'); }()); checkEval(r.join(','), "number,123");
String((function(){ if (true) function f() { return 1; } return typeof f; })())
;
(function() { return eval('for (let f; false; ) {{ function f() {} }} typeof f;'); }())
;
(function() { return eval('try { throw {}; } catch ({ f }) {{ function f() {} }} typeof f;'); }())
;
(function() { return eval('try { throw null; } catch (f) {{ function f() { return 1; } }} typeof f;'); }())
;
checkEval((function(f) { { function f() {} } return f; }(123)).toString(), "123");
checkEval((function() { return eval('let f = 1; if (true) function f() {} else function _f() {} f;'); }()).toString(), "1");

;__ce.end(undefined);

/*---
description: lumen tests::jit_bitnot_numeric_fast_path_and_coercion_bails
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x) { return ~x; }
             var hot = 0;
             for (var i = 0; i < 200; i++) hot = f(i);
             [f(0), f(-1), f(2147483647), f(2147483648),
              f(4294967295), f(4294967296), f(3.9), f(-3.9),
              f(NaN), f(Infinity), f(-Infinity), f('7'),
              f({ valueOf: function () { return 9; } })].join(':')
;
function f(x) { return ~x; }
             for (var i = 0; i < 100; i++) f(i);
             checkEval(String(f(1n)), "-2");
checkEval((0, eval)("function f(x) { return ~x; }\n             for (var i = 0; i < 100; i++) f(i);\n             try { f(Symbol('x')); 'no throw' } catch (e) { e.name }"), "TypeError");

;__ce.end(undefined);

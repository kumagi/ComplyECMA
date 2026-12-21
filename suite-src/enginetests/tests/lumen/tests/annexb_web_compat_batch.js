/*---
description: lumen tests::annexb_web_compat_batch
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
label: function g() {} label1: label2: function f() {} 'ok'
;
var effects = 0; var stored;
             for (var a = (++effects, -1) in stored = a, {a: 0, b: 1, c: 2}) {}
             checkEval([effects, stored, a].join('|'), "1|-1|c");
var called = false; function f() { called = true; return {}; }
             var r; try { f() = 1; } catch (e) { r = e.constructor.name; }
             checkEval([called, r].join('|'), "true|ReferenceError");
checkEval(String(/\1/.exec('\x01')), "\u0001");
checkEval(String(/(.)\1/.exec('a\x01 aa')), "aa,a");
checkEval(String(/\0111/.exec('\x091')), "\t1");
checkEval(String(/\8/.exec('789')), "8");
var d = $262.IsHTMLDDA;
             checkEval([typeof d, !!d, d == null, d === null, String(d())].join('|'), "undefined|false|true|false|null");

;__ce.end(undefined);

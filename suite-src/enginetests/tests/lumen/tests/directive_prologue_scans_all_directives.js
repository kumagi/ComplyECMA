/*---
description: lumen tests::directive_prologue_scans_all_directives
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { var x; '\1'; return 1; } String(f())
;
var s = '\1' + 'use strict'; checkEval(s.length.toString(), "11");

;__ce.end(undefined);

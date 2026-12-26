/*---
description: otto function::TestFunction_name
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function a() {}; a.name
;
function a() {}; var b = a.bind(); checkEval(b.name, "bound a");

;__ce.end(undefined);

/*---
description: js_interpreter regex_system::propriété_source
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/hello/i.source
;
checkEval(new RegExp("world", "g").source, "world");

;__ce.end(undefined);

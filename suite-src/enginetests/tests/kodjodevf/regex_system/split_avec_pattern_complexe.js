/*---
description: js_interpreter regex_system::split_avec_pattern_complexe
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"a,b;c:d".split(/[,;:]/)
;
checkEval("hello123world456".split(/\d+/), "hello,world,");
checkEval("a  b   c".split(/\s+/), "a,b,c");

;__ce.end(undefined);

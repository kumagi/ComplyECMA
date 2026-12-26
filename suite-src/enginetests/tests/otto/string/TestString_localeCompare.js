/*---
description: otto string::TestString_localeCompare
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'a'.localeCompare('c');
;
checkEval('c'.localeCompare('a'), "1");
checkEval('a'.localeCompare('a'), "0");

;__ce.end(undefined);

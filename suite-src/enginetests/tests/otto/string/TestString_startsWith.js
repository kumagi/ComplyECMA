/*---
description: otto string::TestString_startsWith
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
'a'.startsWith('c');
;
checkEval('aa'.startsWith('a'), "true");

;__ce.end(undefined);

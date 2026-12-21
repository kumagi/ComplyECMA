/*---
description: lumen tests::regex_no_line_terminator
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/\n/.test('\n')
;
checkEval(/ab/.test('ab'), "true");

;__ce.end(undefined);

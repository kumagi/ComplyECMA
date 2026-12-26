/*---
description: js_interpreter numeric_separators::Array_of_separated_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([1_000, 0b1010, 0o777, 0xFF], "1000,10,511,255");

;__ce.end(undefined);

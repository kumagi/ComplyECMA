/*---
description: js_interpreter es2021_features::Numeric_separator_with_multiple_underscores
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(1_2_3_4_5, "12345");

;__ce.end(undefined);

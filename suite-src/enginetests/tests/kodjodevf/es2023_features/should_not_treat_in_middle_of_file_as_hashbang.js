/*---
description: js_interpreter es2023_features::should_not_treat_in_middle_of_file_as_hashbang
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const x = 10;
// This is not a hashbang: #!/usr/bin/env node
const y = 20;
checkEval(x + y, "30");


;__ce.end(undefined);

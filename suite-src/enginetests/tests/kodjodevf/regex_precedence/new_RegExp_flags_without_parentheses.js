/*---
description: js_interpreter regex_precedence::new_RegExp_flags_without_parentheses
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new RegExp("hello", "gi").flags, "gi");

;__ce.end(undefined);

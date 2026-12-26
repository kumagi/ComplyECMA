/*---
description: js_interpreter regex_precedence::new_RegExp_source_without_parentheses
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new RegExp("hello", "i").source, "hello");

;__ce.end(undefined);

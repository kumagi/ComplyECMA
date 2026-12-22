/*---
description: jillclimb parser::private_lookup_and_regexp_share_the_grammar_budget
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "this.#p && /(?<x>a+)b/u;\n");

;__ce.end(undefined);

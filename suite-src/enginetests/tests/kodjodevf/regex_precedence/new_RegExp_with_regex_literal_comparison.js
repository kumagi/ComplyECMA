/*---
description: js_interpreter regex_precedence::new_RegExp_with_regex_literal_comparison
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const regex1 = new RegExp("hello", "i");
        const regex2 = /hello/i;
        checkEval(regex1.source === regex2.source && regex1.flags === regex2.flags, "true");
      

;__ce.end(undefined);

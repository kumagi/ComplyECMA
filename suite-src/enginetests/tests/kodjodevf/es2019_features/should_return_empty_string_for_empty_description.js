/*---
description: js_interpreter es2019_features::should_return_empty_string_for_empty_description
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const sym = Symbol('');
        checkEval(sym.description, "");
      

;__ce.end(undefined);

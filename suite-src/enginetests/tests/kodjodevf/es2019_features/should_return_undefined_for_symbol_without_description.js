/*---
description: js_interpreter es2019_features::should_return_undefined_for_symbol_without_description
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const sym = Symbol();
        checkEval(sym.description === undefined, "true");
      

;__ce.end(undefined);

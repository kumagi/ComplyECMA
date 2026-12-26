/*---
description: js_interpreter es2019_features::should_not_be_writable
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const sym = Symbol('test');
        const original = sym.description;
        try {
          sym.description = 'changed';
        } catch {}
        checkEval(sym.description === original, "true");
      

;__ce.end(undefined);

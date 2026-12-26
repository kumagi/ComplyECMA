/*---
description: js_interpreter es2019_features::should_return_description_of_symbol
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const sym = Symbol('mySymbol');
        checkEval(sym.description, "mySymbol");
      

;__ce.end(undefined);

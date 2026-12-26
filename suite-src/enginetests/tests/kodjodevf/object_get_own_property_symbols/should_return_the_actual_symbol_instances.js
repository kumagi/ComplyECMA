/*---
description: js_interpreter object_get_own_property_symbols::should_return_the_actual_symbol_instances
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const s = Symbol('mySymbol');
        const obj = { [s]: 42 };
        const symbols = Object.getOwnPropertySymbols(obj);
        checkEval(symbols[0] === s, "true");
      

;__ce.end(undefined);

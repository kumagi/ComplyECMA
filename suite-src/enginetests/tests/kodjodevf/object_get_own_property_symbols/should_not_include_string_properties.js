/*---
description: js_interpreter object_get_own_property_symbols::should_not_include_string_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const s = Symbol('symbol');
        const obj = {
          [s]: 'symbol value',
          stringProp: 'string value',
          anotherString: 'another'
        };
        const symbols = Object.getOwnPropertySymbols(obj);
        checkEval(symbols.length === 1 && symbols[0] === s, "true");
      

;__ce.end(undefined);

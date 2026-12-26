/*---
description: js_interpreter object_get_own_property_symbols::should_not_include_inherited_symbol_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const s1 = Symbol('own');
        const s2 = Symbol('inherited');
        
        const proto = { [s2]: 'inherited value' };
        const obj = Object.create(proto);
        obj[s1] = 'own value';
        
        checkEval(Object.getOwnPropertySymbols(obj).length, "1");
      

;__ce.end(undefined);

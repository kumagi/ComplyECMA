/*---
description: js_interpreter proxy_reflect::Reflect_get_works
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = { name: 'test' };
        checkEval(Reflect.get(obj, 'name'), "test");
      

;__ce.end(undefined);

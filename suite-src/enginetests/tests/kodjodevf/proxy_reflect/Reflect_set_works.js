/*---
description: js_interpreter proxy_reflect::Reflect_set_works
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = { name: 'original' };
        Reflect.set(obj, 'name', 'updated');
        checkEval(obj.name, "updated");
      

;__ce.end(undefined);

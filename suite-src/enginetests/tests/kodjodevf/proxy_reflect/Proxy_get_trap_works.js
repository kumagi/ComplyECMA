/*---
description: js_interpreter proxy_reflect::Proxy_get_trap_works
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const target = { name: 'original' };
        const handler = {
          get: function(target, property) {
            if (property === 'name') {
              return 'intercepted';
            }
            return target[property];
          }
        };
        const proxy = new Proxy(target, handler);
        checkEval(proxy.name, "intercepted");
      

;__ce.end(undefined);

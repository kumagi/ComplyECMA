/*---
description: js_interpreter proxy_reflect::Proxy_constructor_creates_proxy_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const target = { name: 'test' };
        const handler = {};
        const proxy = new Proxy(target, handler);
        checkEval(proxy.name, "test");
      

;__ce.end(undefined);

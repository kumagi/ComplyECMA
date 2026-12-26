/*---
description: js_interpreter regex_precedence::chained_property_access_on_new_RegExp
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const r = new RegExp("test", "g");
        checkEval(r.source + ":" + r.flags, "test:g");
      

;__ce.end(undefined);

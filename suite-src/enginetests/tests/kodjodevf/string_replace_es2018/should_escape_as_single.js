/*---
description: js_interpreter string_replace_es2018::should_escape_as_single
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /\d+/;
        const result = 'Price: 123'.replace(regex, '$$$$1');
        checkEval(result, "Price: $$1");
      

;__ce.end(undefined);

/*---
description: js_interpreter string_replace_es2018::should_handle_empty_named_group_capture
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<text>\w*)x/;
        const result = 'x test'.replace(regex, 'text=[$<text>]');
        checkEval(result, "text=[] test");
      

;__ce.end(undefined);

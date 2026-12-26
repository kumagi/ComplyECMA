/*---
description: js_interpreter intl::should_handle_ListFormat_with_special_characters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const lf = new Intl.ListFormat('en-US');
          const result = lf.format(['<html>', '&amp;', '"quotes"']);
          checkEval(result.includes('<html>') && result.includes('&amp;'), "true");
        

;__ce.end(undefined);

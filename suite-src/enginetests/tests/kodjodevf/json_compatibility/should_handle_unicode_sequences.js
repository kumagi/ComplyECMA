/*---
description: js_interpreter json_compatibility::should_handle_unicode_sequences
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          JSON.parse('{"unicode": "\u0048\u0065\u006c\u006c\u006f"}');
;

          checkEval(JSON.parse('{"unicode": "\u0048\u0065\u006c\u006c\u006f"}').unicode, "Hello");
        

;__ce.end(undefined);

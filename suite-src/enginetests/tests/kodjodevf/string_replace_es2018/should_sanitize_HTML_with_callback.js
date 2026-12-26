/*---
description: js_interpreter string_replace_es2018::should_sanitize_HTML_with_callback
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const regex = /(?<tag><[^>]+>)/g;
        const result = 'Hello <b>world</b>!'.replace(regex, function(match, p1, offset, string, groups) {
          return '[TAG]';
        });
        checkEval(result, "Hello [TAG]world[TAG]!");
      

;__ce.end(undefined);

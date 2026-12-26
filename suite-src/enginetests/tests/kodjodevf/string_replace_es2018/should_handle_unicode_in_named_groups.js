/*---
description: js_interpreter string_replace_es2018::should_handle_unicode_in_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<emoji>😀)/;
        const result = 'Hello 😀 World'.replace(regex, '[$<emoji>]');
        checkEval(result, "Hello [\ud83d\ude00] World");
      

;__ce.end(undefined);

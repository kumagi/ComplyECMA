/*---
description: js_interpreter string_replace_es2018::should_convert_snake_case_to_camelCase
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const regex = /_(?<letter>[a-z])/g;
        const result = 'hello_world_from_javascript'.replace(regex, function(match, p1, offset, string, groups) {
          return groups.letter.toUpperCase();
        });
        checkEval(result, "helloWorldFromJavascript");
      

;__ce.end(undefined);

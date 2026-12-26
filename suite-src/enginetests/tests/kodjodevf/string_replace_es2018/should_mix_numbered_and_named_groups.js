/*---
description: js_interpreter string_replace_es2018::should_mix_numbered_and_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<name>[a-z]+)(\d+)/;
        const result = 'test123'.replace(regex, 'name=$<name> num=$2');
        checkEval(result, "name=test num=123");
      

;__ce.end(undefined);

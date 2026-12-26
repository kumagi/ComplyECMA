/*---
description: js_interpreter string_replace_es2018::should_handle_groups_object_without_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(\d+)/;
        const result = '123'.replace(regex, function(match, p1, offset, string, groups) {
          return 'hasGroups=' + (typeof groups === 'undefined');
        });
        checkEval(result, "hasGroups=true");
      

;__ce.end(undefined);

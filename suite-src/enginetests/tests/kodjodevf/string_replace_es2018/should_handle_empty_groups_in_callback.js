/*---
description: js_interpreter string_replace_es2018::should_handle_empty_groups_in_callback
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<required>\w+)(?<optional>\d*)/;
        const result = 'test'.replace(regex, function(match, p1, p2, offset, string, groups) {
          return groups.required + ':' + (groups.optional || 'none');
        });
        checkEval(result, "test:none");
      

;__ce.end(undefined);

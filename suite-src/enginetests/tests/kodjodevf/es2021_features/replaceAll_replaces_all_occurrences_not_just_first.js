/*---
description: js_interpreter es2021_features::replaceAll_replaces_all_occurrences_not_just_first
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const count = "aaa".replaceAll("a", "b");
        checkEval(count, "bbb");
      

;__ce.end(undefined);

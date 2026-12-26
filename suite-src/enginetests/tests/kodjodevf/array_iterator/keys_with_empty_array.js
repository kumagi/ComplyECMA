/*---
description: js_interpreter array_iterator::keys_with_empty_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var arr = [];
        var iterator = arr.keys();
        var result = iterator.next();
        checkEval(result.done, "true");
      

;__ce.end(undefined);

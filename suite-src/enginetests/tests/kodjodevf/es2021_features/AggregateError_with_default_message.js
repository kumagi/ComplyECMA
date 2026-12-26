/*---
description: js_interpreter es2021_features::AggregateError_with_default_message
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const error = new AggregateError([]);
        checkEval(error.message, "");
      

;__ce.end(undefined);

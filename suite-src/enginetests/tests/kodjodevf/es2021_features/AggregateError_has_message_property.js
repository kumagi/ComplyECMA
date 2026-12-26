/*---
description: js_interpreter es2021_features::AggregateError_has_message_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const error = new AggregateError([], "Custom message");
        checkEval(error.message, "Custom message");
      

;__ce.end(undefined);

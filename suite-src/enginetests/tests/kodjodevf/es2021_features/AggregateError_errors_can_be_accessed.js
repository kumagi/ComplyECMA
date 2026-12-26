/*---
description: js_interpreter es2021_features::AggregateError_errors_can_be_accessed
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const error = new AggregateError(
          ["First", "Second", "Third"]
        );
        checkEval(error.errors[1], "Second");
      

;__ce.end(undefined);

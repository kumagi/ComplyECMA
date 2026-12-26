/*---
description: js_interpreter es2021_features::AggregateError_has_errors_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const error = new AggregateError(
          ["Error 1", "Error 2", "Error 3"],
          "Test error"
        );
        checkEval(error.errors.length, "3");
      

;__ce.end(undefined);

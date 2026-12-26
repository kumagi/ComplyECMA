/*---
description: js_interpreter es2021_features::AggregateError_constructor_with_array_of_errors
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const error = new AggregateError(
          [new Error("Error 1"), new Error("Error 2")],
          "Multiple errors occurred"
        );
        checkEval(error.name, "AggregateError");
      

;__ce.end(undefined);

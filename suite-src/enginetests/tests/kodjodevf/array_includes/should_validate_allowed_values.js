/*---
description: js_interpreter array_includes::should_validate_allowed_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const allowedColors = ["red", "green", "blue"];
          const userColor = "green";
          checkEval(allowedColors.includes(userColor), "true");
        

;__ce.end(undefined);

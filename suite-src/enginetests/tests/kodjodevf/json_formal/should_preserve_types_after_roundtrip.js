/*---
description: js_interpreter json_formal::should_preserve_types_after_roundtrip
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var original = {str: "hello", num: 42, bool: true};
          var restored = JSON.parse(JSON.stringify(original));
          checkEval(typeof restored.str + "," + typeof restored.num + "," + typeof restored.bool, "string,number,boolean");
        

;__ce.end(undefined);

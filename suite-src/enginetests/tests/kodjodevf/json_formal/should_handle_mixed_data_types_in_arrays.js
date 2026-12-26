/*---
description: js_interpreter json_formal::should_handle_mixed_data_types_in_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var mixed = [1, "hello", true, null, {name: "test"}];
          var restored = JSON.parse(JSON.stringify(mixed));
          checkEval(typeof restored[0] + "," + typeof restored[1] + "," + typeof restored[4], "number,string,object");
        

;__ce.end(undefined);

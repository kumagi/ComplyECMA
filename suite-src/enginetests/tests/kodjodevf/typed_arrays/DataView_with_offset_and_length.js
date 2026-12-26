/*---
description: js_interpreter typed_arrays::DataView_with_offset_and_length
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var buffer = new ArrayBuffer(16);
          var view = new DataView(buffer, 4, 8);
          checkEval(view.byteLength, "8");
        

;__ce.end(undefined);

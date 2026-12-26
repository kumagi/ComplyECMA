/*---
description: js_interpreter typed_arrays::DataView_setInt8_and_getInt8
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var buffer = new ArrayBuffer(4);
          var view = new DataView(buffer);
          view.setInt8(0, -128);
          checkEval(view.getInt8(0), "-128");
        

;__ce.end(undefined);

/*---
description: js_interpreter typed_arrays::DataView_setUint8_and_getUint8
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var buffer = new ArrayBuffer(4);
          var view = new DataView(buffer);
          view.setUint8(0, 42);
          checkEval(view.getUint8(0), "42");
        

;__ce.end(undefined);

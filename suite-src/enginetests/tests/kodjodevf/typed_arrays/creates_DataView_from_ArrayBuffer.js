/*---
description: js_interpreter typed_arrays::creates_DataView_from_ArrayBuffer
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var buffer = new ArrayBuffer(16);
          var view = new DataView(buffer);
          checkEval(view.byteLength, "16");
        

;__ce.end(undefined);

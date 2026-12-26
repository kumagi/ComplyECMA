/*---
description: js_interpreter bitwise_operators::Extract_RGB_components
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const color = 0xFF8040;
          const r = (color >> 16) & 0xFF;
          const g = (color >> 8) & 0xFF;
          const b = color & 0xFF;
          checkEval([r, g, b], "255,128,64");
        

;__ce.end(undefined);

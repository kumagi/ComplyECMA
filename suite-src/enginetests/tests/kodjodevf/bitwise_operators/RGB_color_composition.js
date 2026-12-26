/*---
description: js_interpreter bitwise_operators::RGB_color_composition
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const r = 255;
          const g = 128;
          const b = 64;
          const color = (r << 16) | (g << 8) | b;
          checkEval(color, "16744512");
        

;__ce.end(undefined);

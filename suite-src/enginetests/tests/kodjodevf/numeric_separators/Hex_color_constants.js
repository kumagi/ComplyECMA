/*---
description: js_interpreter numeric_separators::Hex_color_constants
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const red = 0xFF_00_00;
          const green = 0x00_FF_00;
          const blue = 0x00_00_FF;
          checkEval([red, green, blue], "16711680,65280,255");
        

;__ce.end(undefined);

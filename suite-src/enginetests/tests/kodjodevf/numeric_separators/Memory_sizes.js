/*---
description: js_interpreter numeric_separators::Memory_sizes
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const kilobyte = 1_024;
          const megabyte = kilobyte * 1_024;
          const gigabyte = megabyte * 1_024;
          checkEval(gigabyte, "1073741824");
        

;__ce.end(undefined);

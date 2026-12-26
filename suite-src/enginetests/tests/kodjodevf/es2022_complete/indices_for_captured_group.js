/*---
description: js_interpreter es2022_complete::indices_for_captured_group
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const match = /a(bc)/d.exec('xyzabcdef');
          checkEval(match.indices[1][0] + ',' + match.indices[1][1], "4,6");
        

;__ce.end(undefined);

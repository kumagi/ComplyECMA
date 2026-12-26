/*---
description: js_interpreter es2022_complete::indices_with_global_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /a/dg;
          const match = regex.exec('abcabc');
          checkEval(match.indices[0][0] + ',' + match.indices[0][1], "0,1");
        

;__ce.end(undefined);

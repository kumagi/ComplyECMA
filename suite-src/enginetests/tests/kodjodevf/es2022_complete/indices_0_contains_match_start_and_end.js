/*---
description: js_interpreter es2022_complete::indices_0_contains_match_start_and_end
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const match = /abc/d.exec('xyzabcdef');
          checkEval(match.indices[0][0] + ',' + match.indices[0][1], "3,6");
        

;__ce.end(undefined);

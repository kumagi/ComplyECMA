/*---
description: js_interpreter es2022_complete::match_at_end_of_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const match = /def/d.exec('abcdef');
          checkEval(match.indices[0][0] + ',' + match.indices[0][1], "3,6");
        

;__ce.end(undefined);

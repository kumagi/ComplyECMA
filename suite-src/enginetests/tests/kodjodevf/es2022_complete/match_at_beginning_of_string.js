/*---
description: js_interpreter es2022_complete::match_at_beginning_of_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const match = /abc/d.exec('abcdef');
          checkEval(match.indices[0][0] + ',' + match.indices[0][1], "0,3");
        

;__ce.end(undefined);

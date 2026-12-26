/*---
description: js_interpreter es2022_complete::RegExp_d_with_String_at
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const match = /test/d.exec('abctestxyz');
          const start = match.indices[0][0];
          checkEval('abctestxyz'.at(start), "t");
        

;__ce.end(undefined);

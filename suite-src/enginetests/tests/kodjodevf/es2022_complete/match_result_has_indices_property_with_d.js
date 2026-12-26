/*---
description: js_interpreter es2022_complete::match_result_has_indices_property_with_d
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const match = /abc/d.exec('xyzabcdef');
          checkEval(typeof match.indices, "object");
        

;__ce.end(undefined);

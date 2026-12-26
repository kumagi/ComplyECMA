/*---
description: js_interpreter es2022_complete::indices_for_multiple_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const match = /(a)(b)(c)/d.exec('xyzabcdef');
          const i1 = match.indices[1][0] + ',' + match.indices[1][1];
          const i2 = match.indices[2][0] + ',' + match.indices[2][1];
          const i3 = match.indices[3][0] + ',' + match.indices[3][1];
          checkEval(i1 + '|' + i2 + '|' + i3, "3,4|4,5|5,6");
        

;__ce.end(undefined);

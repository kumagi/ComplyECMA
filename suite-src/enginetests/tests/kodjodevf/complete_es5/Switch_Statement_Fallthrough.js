/*---
description: js_interpreter complete_es5::Switch_Statement_Fallthrough
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var x = 1;
        var result = '';

        switch (x) {
          case 1:
            result += 'one';
          case 2:
            result += 'two';
            break;
          case 3:
            result += 'three';
            break;
        }

        checkEval(result, "onetwo");
      

;__ce.end(undefined);

/*---
description: js_interpreter complete_es5::Switch_Statement_Default_Case
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var x = 5;
        var result = 0;

        switch (x) {
          case 1:
            result = 10;
            break;
          case 2:
            result = 20;
            break;
          default:
            result = 100;
        }

        checkEval(result, "100");
      

;__ce.end(undefined);

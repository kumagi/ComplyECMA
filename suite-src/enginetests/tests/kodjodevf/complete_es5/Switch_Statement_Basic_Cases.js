/*---
description: js_interpreter complete_es5::Switch_Statement_Basic_Cases
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var x = 2;
        var result = 0;

        switch (x) {
          case 1:
            result = 10;
            break;
          case 2:
            result = 20;
            break;
          case 3:
            result = 30;
            break;
          default:
            result = 99;
        }

        checkEval(result, "20");
      

;__ce.end(undefined);

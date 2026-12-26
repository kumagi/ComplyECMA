/*---
description: js_interpreter complete_es5::Switch_Statement_String_Cases
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var fruit = 'apple';
        var color = '';

        switch (fruit) {
          case 'banana':
            color = 'yellow';
            break;
          case 'apple':
            color = 'red';
            break;
          case 'orange':
            color = 'orange';
            break;
          default:
            color = 'unknown';
        }

        checkEval(color, "red");
      

;__ce.end(undefined);

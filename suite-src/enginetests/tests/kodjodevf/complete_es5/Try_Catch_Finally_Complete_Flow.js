/*---
description: js_interpreter complete_es5::Try_Catch_Finally_Complete_Flow
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var result = '';

        try {
          result += 'try';
          throw "error";
        } catch (e) {
          result += 'catch';
        } finally {
          result += 'finally';
        }

        checkEval(result, "trycatchfinally");
      

;__ce.end(undefined);

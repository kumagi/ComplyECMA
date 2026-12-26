/*---
description: js_interpreter complete_es5::Try_Finally_Without_Catch
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var result = '';

        try {
          result += 'try';
        } finally {
          result += 'finally';
        }

        checkEval(result, "tryfinally");
      

;__ce.end(undefined);

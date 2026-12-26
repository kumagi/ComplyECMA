/*---
description: js_interpreter complete_es5::Nested_Try_Catch_with_Switch
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var result = '';

        try {
          result += 'outer-try';

          try {
            result += '-inner-try';
            throw 'inner-error';
          } catch (innerE) {
            result += '-inner-catch';

            var x = 2;
            switch (x) {
              case 1:
                result += '-case1';
                break;
              case 2:
                result += '-case2';
                break;
              default:
                result += '-default';
            }

            throw 'outer-error';
          }

        } catch (outerE) {
          result += '-outer-catch';
        } finally {
          result += '-finally';
        }

        checkEval(result, "outer-try-inner-try-inner-catch-case2-outer-catch-finally");
      

;__ce.end(undefined);

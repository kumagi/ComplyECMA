/*---
description: otto global::TestGlobal_skipEnumeration
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var found = [];
            for (var test in this) {
                if (false ||
                    test === 'NaN' ||
                    test === 'undefined' ||
                    test === 'Infinity' ||
                    false) {
                    found.push(test)
                }
            }
            found.length;
;

            var found = [];
            for (var test in this) {
                if (false ||
                    test === 'Object' ||
                    test === 'Function' ||
                    test === 'String' ||
                    test === 'Number' ||
                    test === 'Array' ||
                    test === 'Boolean' ||
                    test === 'Date' ||
                    test === 'RegExp' ||
                    test === 'Error' ||
                    test === 'EvalError' ||
                    test === 'RangeError' ||
                    test === 'ReferenceError' ||
                    test === 'SyntaxError' ||
                    test === 'TypeError' ||
                    test === 'URIError' ||
                    false) {
                    found.push(test)
                }
            }
            checkEval(found.length, "0");
        

;__ce.end(undefined);

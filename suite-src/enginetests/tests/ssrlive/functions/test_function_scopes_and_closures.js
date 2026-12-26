/*---
description: ssrlive/javascript functions::test_function_scopes_and_closures
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const _name = "Chamakh";
            // A nested function example
            function getScore() {
                const num1 = 2;
                const num2 = 3;

                function add() {
                    return `${_name} scored ${num1 + num2}`;
                }

                return add();
            }

            checkEval(getScore(), "Chamakh scored 5"); // "Chamakh scored 5"
        

;__ce.end(undefined);

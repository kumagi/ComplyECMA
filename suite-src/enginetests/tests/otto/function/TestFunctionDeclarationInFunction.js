/*---
description: otto function::TestFunctionDeclarationInFunction
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function abc(def){
                return def;
                function def(){
                    return 1;
                }
            }
            checkEval(typeof abc(), "function");
        

;__ce.end(undefined);

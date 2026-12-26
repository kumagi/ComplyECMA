/*---
description: otto otto::TestWith
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var def;
            with({ abc: 9 }) {
                def = abc;
            }
            def;
;

            var def;
            with({ abc: function(){
                return 11;
            } }) {
                def = abc();
            }
            checkEval(def, "11");
        

;__ce.end(undefined);

/*---
description: otto string::TestString
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = (new String("xyzzy")).length;
            def = new String().length;
            ghi = new String("Nothing happens.").length;
;
checkEval(abc, "5");
checkEval(def, "0");
checkEval(ghi, "16");
checkEval("".length, "0");
checkEval("a\uFFFFbc".length, "4");
checkEval(String(+0), "0");
checkEval(String(-0), "0");
checkEval(""+-0, "0");

            var abc = Object.getOwnPropertyDescriptor(String, "prototype");
            checkEval([   [ typeof String.prototype ],
                [ abc.writable, abc.enumerable, abc.configurable ] ], "object,false,false,false");
        

;__ce.end(undefined);

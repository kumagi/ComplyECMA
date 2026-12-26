/*---
description: ssrlive/javascript iterator_string::string_charcode_single
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval((function(){
            let s = "a𠮷b";
            return s.charCodeAt(1);
        })(), "55362");
    

;__ce.end(undefined);

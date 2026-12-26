/*---
description: ssrlive/javascript iterator_string::string_iterator_combining_mark
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let s = "y̆";
        let out = [];
        for (let ch of s) { out.push(ch); }
        checkEval(JSON.stringify(out), "[\"y\",\"̆\"]");
    

;__ce.end(undefined);

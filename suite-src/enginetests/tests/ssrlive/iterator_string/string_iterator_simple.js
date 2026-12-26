/*---
description: ssrlive/javascript iterator_string::string_iterator_simple
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let out = [];
        for (let ch of "abc") { out.push(ch); }
        checkEval(JSON.stringify(out), "[\"a\",\"b\",\"c\"]");
    

;__ce.end(undefined);

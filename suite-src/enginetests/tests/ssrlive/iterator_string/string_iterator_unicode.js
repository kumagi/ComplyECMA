/*---
description: ssrlive/javascript iterator_string::string_iterator_unicode
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let s = "a𠮷b";
        let out = [];
        out.push(s.length);
        out.push(s.charCodeAt(0)); out.push(s.charCodeAt(1)); out.push(s.charCodeAt(2)); out.push(s.charCodeAt(3));
        for (let ch of s) { out.push(ch); }
        checkEval(JSON.stringify(out), "[4,97,55362,57271,98,\"a\",\"\ud842\udfb7\",\"b\"]");
    

;__ce.end(undefined);

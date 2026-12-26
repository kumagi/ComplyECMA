/*---
description: js_interpreter microbench::regexp_ascii
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var i, j, r, s;
        s = "the quick brown fox jumped over the lazy dog"
        for(j = 0; j < 5; j++) {
          for(i = 0; i < 10; i++)
            r = /the quick brown fox/.exec(s)
        }
        checkEval(r[0], "the quick brown fox");
      

;__ce.end(undefined);

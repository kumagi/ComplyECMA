/*---
description: lumen tests::compiled_regexp_literal_is_fresh
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

      function make() { return /a+/gi; }
      var a = make(), b = make();
      a.lastIndex = 7;
      checkEval((a !== b) + ":" + b.lastIndex + ":" + b.source + ":" + b.flags, "true:0:a+:gi");
    

;__ce.end(undefined);

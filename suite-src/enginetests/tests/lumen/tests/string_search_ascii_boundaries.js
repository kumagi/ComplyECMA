/*---
description: lumen tests::string_search_ascii_boundaries
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const s = "start😀middle\uD800end";
          [s.startsWith("start"), s.includes("middle"), s.endsWith("end", undefined),
           s.includes("\uDE00"), s.startsWith("middle", 7), s.endsWith("middle", 13),
           s.includes("middle", 8), "abc".endsWith("é"), "abc".includes("", Infinity),
           "abc".startsWith("", Infinity)].join(",")
;

          let calls = 0;
          const pos = { valueOf() { calls++; return 1; } };
          checkEval("abc".startsWith("b", pos) && "abc".endsWith("a", pos) &&
              "abc".includes("b", pos) && calls, "3");
        

;__ce.end(undefined);

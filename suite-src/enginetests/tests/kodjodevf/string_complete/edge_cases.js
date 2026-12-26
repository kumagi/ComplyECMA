/*---
description: js_interpreter string_complete::edge_cases
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var empty = "";
        var results = {
          emptyLength: empty.length,
          emptyCharAt: empty.charAt(0),
          emptySubstring: empty.substring(0, 5),
          emptyIndexOf: empty.indexOf("x")
        };
        
        console.log("Empty string tests:", results.emptyLength, results.emptyCharAt, results.emptyIndexOf);
        checkEval(results.emptyLength, "0");
      

;__ce.end(undefined);

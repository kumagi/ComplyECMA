/*---
description: js_interpreter string_complete::string_split_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "a,b,c,d";
        var parts = str.split(",");
        console.log("Parts:", parts);
        checkEval(parts.length, "4");
      

;__ce.end(undefined);

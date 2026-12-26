/*---
description: js_interpreter string_complete::string_startsWith_and_endsWith
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "Hello World";
        var starts = str.startsWith("Hello");
        var ends = str.endsWith("World");
        console.log("Starts with Hello:", starts, "Ends with World:", ends);
        checkEval(starts && ends, "true");
      

;__ce.end(undefined);

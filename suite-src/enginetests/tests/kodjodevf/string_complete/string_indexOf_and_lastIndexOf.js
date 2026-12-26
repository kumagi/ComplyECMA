/*---
description: js_interpreter string_complete::string_indexOf_and_lastIndexOf
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "Hello World Hello";
        var first = str.indexOf("Hello");
        var last = str.lastIndexOf("Hello");
        var notFound = str.indexOf("xyz");
        console.log("First:", first, "Last:", last, "Not found:", notFound);
        checkEval(first + "," + last + "," + notFound, "0,12,-1");
      

;__ce.end(undefined);

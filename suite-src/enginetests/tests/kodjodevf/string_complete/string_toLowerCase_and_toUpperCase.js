/*---
description: js_interpreter string_complete::string_toLowerCase_and_toUpperCase
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "Hello World";
        checkEval(str.toLowerCase() + "|" + str.toUpperCase(), "hello world|HELLO WORLD");
      

;__ce.end(undefined);

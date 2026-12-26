/*---
description: js_interpreter complete_prototype_system::toUpperCase_and_toLowerCase
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var str = "Hello World";
          var upper = str.toUpperCase();
          var lower = str.toLowerCase();
          checkEval(upper + "|" + lower, "HELLO WORLD|hello world");
        

;__ce.end(undefined);

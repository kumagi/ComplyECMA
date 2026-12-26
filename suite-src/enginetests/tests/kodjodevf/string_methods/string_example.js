/*---
description: js_interpreter string_methods::string_example
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function processText(text) {
          var result = {
            length: text.length,
            firstChar: text.charAt(0),
            lastChar: text.charAt(text.length - 1),
            hasSpace: text.indexOf(" ") !== -1
          };
          return result;
        }
        
        var info = processText("Hello World");
        console.log("Length:", info.length);
        console.log("First:", info.firstChar, "Last:", info.lastChar);
        console.log("Has space:", info.hasSpace);
        
        checkEval(info.length, "11");
      

;__ce.end(undefined);

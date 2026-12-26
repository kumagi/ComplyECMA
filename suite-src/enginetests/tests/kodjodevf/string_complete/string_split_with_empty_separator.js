/*---
description: js_interpreter string_complete::string_split_with_empty_separator
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var str = "abc";
        var chars = str.split("");
        console.log("Characters:", chars);
        checkEval(chars.length, "3");
      

;__ce.end(undefined);

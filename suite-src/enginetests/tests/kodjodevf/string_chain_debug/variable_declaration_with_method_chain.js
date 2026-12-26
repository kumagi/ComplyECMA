/*---
description: js_interpreter string_chain_debug::variable_declaration_with_method_chain
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function processEmail(email) {
          var cleaned = email.trim().toLowerCase()
          var atIndex = cleaned.indexOf("@")
          return cleaned
        }
        
        var result = processEmail("  JOHN@EXAMPLE.COM  ")
        checkEval(result, "john@example.com");
      

;__ce.end(undefined);

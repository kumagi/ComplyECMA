/*---
description: js_interpreter string_complete::complete_string_processing_example
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function processEmail(email) {
          // Normaliser
          var cleaned = email.trim().toLowerCase();
          
          // Check basic format
          var atIndex = cleaned.indexOf("@");
          if (atIndex === -1) {
            return null;
          }
          
          // Extraire les parties
          var username = cleaned.substring(0, atIndex);
          var domain = cleaned.substring(atIndex + 1);
          
          // Checks
          var hasValidUsername = username.length > 0 && !username.includes("..");
          var hasValidDomain = domain.length > 0 && domain.includes(".");
          
          return {
            original: email,
            cleaned: cleaned,
            username: username,
            domain: domain,
            valid: hasValidUsername && hasValidDomain,
            info: {
              usernameLength: username.length,
              domainLength: domain.length,
              totalLength: cleaned.length
            }
          };
        }
        
        var result = processEmail("  John.Doe@Example.COM  ");
        console.log("Original:", result.original);
        console.log("Cleaned:", result.cleaned);
        console.log("Username:", result.username);
        console.log("Domain:", result.domain);
        console.log("Valid:", result.valid);
        console.log("Info:", result.info.usernameLength, result.info.domainLength);
        
        checkEval(result.valid, "true");
      

;__ce.end(undefined);

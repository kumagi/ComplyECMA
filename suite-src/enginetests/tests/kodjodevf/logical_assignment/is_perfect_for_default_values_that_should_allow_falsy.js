/*---
description: js_interpreter logical_assignment::is_perfect_for_default_values_that_should_allow_falsy
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const config = {
            port: 0,
            debug: false,
            host: null
          };
          
          config.port ??= 8080;     // 0 is preserved
          config.debug ??= true;    // false is preserved
          config.host ??= 'localhost'; // null is replaced
          
          checkEval([config.port, config.debug, config.host], "0,false,localhost");
        

;__ce.end(undefined);

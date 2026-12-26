/*---
description: js_interpreter logical_assignment::works_with_default_values_pattern
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const config = {
            port: 0,
            host: null
          };
          
          config.port ||= 8080;
          config.host ||= 'localhost';
          
          checkEval([config.port, config.host], "8080,localhost");
        

;__ce.end(undefined);

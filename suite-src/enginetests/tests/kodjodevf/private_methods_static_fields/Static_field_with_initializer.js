/*---
description: js_interpreter private_methods_static_fields::Static_field_with_initializer
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Config {
            static version = '1.0.0';
            static maxUsers = 100;
            static enabled = true;
          }
          
          checkEval([Config.version, Config.maxUsers, Config.enabled], "1.0.0,100,true");
        

;__ce.end(undefined);

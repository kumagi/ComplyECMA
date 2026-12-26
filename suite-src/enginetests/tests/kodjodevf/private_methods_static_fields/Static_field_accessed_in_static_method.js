/*---
description: js_interpreter private_methods_static_fields::Static_field_accessed_in_static_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          class Settings {
            static theme = 'dark';
            
            static getTheme() {
              return Settings.theme;
            }
            
            static setTheme(newTheme) {
              Settings.theme = newTheme;
            }
          }
          
          const original = Settings.getTheme();
          Settings.setTheme('light');
          const changed = Settings.getTheme();
          checkEval([original, changed], "dark,light");
        

;__ce.end(undefined);

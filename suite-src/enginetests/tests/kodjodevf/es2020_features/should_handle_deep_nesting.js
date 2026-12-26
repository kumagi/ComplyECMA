/*---
description: js_interpreter es2020_features::should_handle_deep_nesting
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const data = {
            users: {
              admin: {
                profile: {
                  name: 'SuperAdmin'
                }
              }
            }
          };
          const value = data?.users?.admin?.profile?.name;
          checkEval(value, "SuperAdmin");
        

;__ce.end(undefined);

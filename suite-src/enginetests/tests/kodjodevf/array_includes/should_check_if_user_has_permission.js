/*---
description: js_interpreter array_includes::should_check_if_user_has_permission
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const permissions = ["read", "write", "execute"];
          const hasWritePermission = permissions.includes("write");
          const hasDeletePermission = permissions.includes("delete");
          checkEval(hasWritePermission && !hasDeletePermission, "true");
        

;__ce.end(undefined);

/*---
description: js_interpreter es2018_features::should_use_named_groups_in_email_regex
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<user>[^@]+)@(?<domain>.+)/;
          const match = regex.exec('test@example.com');
          checkEval(match.groups.user + '/' + match.groups.domain, "test/example.com");
        

;__ce.end(undefined);

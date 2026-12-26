/*---
description: js_interpreter es2018_features::should_use_named_groups_in_URL_regex
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<protocol>https?):\/\/(?<host>[^\/]+)/;
          const match = regex.exec('https://example.com/path');
          checkEval(match.groups.protocol + ',' + match.groups.host, "https,example.com");
        

;__ce.end(undefined);

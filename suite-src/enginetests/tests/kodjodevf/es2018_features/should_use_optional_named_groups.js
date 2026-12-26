/*---
description: js_interpreter es2018_features::should_use_optional_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<required>\d+)(?<optional>[a-z]+)?/;
          const match = regex.exec('123');
          checkEval(match.groups.required + ',' + (match.groups.optional === undefined), "123,true");
        

;__ce.end(undefined);

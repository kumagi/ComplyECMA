/*---
description: js_interpreter es2018_features::should_access_named_group_with_bracket_notation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const regex = /(?<foo>\w+)/;
          const match = regex.exec('bar');
          checkEval(match.groups['foo'], "bar");
        

;__ce.end(undefined);

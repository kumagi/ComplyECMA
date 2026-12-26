/*---
description: js_interpreter es2018_features::should_use_lookbehind_with_named_groups
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const regex = /(?<=\$)(?<amount>\d+)/;
          const match = regex.exec('$100');
          checkEval(match.groups.amount, "100");
        

;__ce.end(undefined);

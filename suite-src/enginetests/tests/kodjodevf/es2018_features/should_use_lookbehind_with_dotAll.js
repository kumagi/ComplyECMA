/*---
description: js_interpreter es2018_features::should_use_lookbehind_with_dotAll
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const text = 'prefix\n$100';
        const regex = /(?<=\$).*/s;
        const match = text.match(regex);
        checkEval(match ? match[0] : null, "100");
      

;__ce.end(undefined);

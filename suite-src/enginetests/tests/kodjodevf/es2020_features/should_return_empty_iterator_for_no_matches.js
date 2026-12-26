/*---
description: js_interpreter es2020_features::should_return_empty_iterator_for_no_matches
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = 'hello world';
          const regex = /xyz/g;
          const matches = [...str.matchAll(regex)];
          checkEval(matches.length, "0");
        

;__ce.end(undefined);

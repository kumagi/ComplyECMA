/*---
description: js_interpreter es2019_features::should_have_trimRight_as_alias
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const str = 'hello  ';
          checkEval(str.trimRight(), "hello");
        

;__ce.end(undefined);

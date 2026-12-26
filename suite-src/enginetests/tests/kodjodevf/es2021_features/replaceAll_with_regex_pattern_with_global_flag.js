/*---
description: js_interpreter es2021_features::replaceAll_with_regex_pattern_with_global_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const str = "foo1 bar2 baz3";
        checkEval(str.replaceAll(/\d/g, "X"), "fooX barX bazX");
      

;__ce.end(undefined);

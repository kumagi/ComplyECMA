/*---
description: js_interpreter object_destructuring_shorthand::should_handle_shorthand_with_rest_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {a: 1, b: 2, c: 3, d: 4};
        const {a, b, ...rest} = obj;
        checkEval(JSON.stringify({a, b, rest}), "{\"a\":1,\"b\":2,\"rest\":{\"c\":3,\"d\":4}}");
      

;__ce.end(undefined);

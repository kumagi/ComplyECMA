/*---
description: js_interpreter logical_assignment::Nested_logical_assignments
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const outer = { inner: { value: null } };
          outer.inner.value ??= 'nested';
          checkEval(outer.inner.value, "nested");
        

;__ce.end(undefined);

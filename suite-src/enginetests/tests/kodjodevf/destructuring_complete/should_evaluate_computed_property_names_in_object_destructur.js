/*---
description: js_interpreter destructuring_complete::should_evaluate_computed_property_names_in_object_destructur
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let value;
        const key = 'answer';
        ({ [key]: value } = { answer: 42 });
        checkEval(value, "42");
      

;__ce.end(undefined);

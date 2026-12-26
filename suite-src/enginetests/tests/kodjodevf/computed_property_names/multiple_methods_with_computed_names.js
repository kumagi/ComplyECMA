/*---
description: js_interpreter computed_property_names::multiple_methods_with_computed_names
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {
            ["method" + "1"]() { return "first"; },
            ["method" + "2"]() { return "second"; }
          };
;
checkEval(obj.method1(), "first");
checkEval(obj.method2(), "second");

;__ce.end(undefined);

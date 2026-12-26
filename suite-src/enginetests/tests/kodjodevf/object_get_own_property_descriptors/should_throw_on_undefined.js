/*---
description: js_interpreter object_get_own_property_descriptors::should_throw_on_undefined
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("          try {\n            Object.getOwnPropertyDescriptors(undefined);\n            false;\n          } catch (e) {\n            e.name === 'TypeError';\n          }\n        "), "true");

;__ce.end(undefined);

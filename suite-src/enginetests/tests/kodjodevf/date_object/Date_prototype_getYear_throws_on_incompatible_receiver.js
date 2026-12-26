/*---
description: js_interpreter date_object::Date_prototype_getYear_throws_on_incompatible_receiver
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("        try {\n          Date.prototype.getYear.call({});\n          false;\n        } catch (error) {\n          error instanceof TypeError;\n        }\n      "), "true");

;__ce.end(undefined);

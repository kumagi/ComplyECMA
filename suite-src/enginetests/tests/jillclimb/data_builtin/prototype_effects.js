/*---
description: jillclimb data_builtin::prototype_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var b = new ArrayBuffer(4, { maxByteLength: 8 }), order = \"\";\nvar f = DataView.bind(null);\nvar offset = {\n  valueOf: function() {\n    order += \"o\";\n    return 2;\n  },\n};\nvar length = {\n  valueOf: function() {\n    order += \"l\";\n    return 2;\n  },\n};\nObject.defineProperty(f, \"prototype\", {\n  get: function() {\n    order += \"p\";\n    b.resize(3);\n    return null;\n  },\n});\ntry {\n  Reflect.construct(DataView, [b, offset, length], f);\n  false;\n} catch (e) {\n  e instanceof RangeError && order === \"olp\";\n}\n"), "true");

;__ce.end(undefined);

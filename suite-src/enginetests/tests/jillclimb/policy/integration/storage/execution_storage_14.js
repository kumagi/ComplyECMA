/*---
description: jillclimb policy::integration::storage::execution_storage_14
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"use strict\";\ntry {\n  let order = \"\";\n  function compare(source) {\n    const copy = { ...source };\n    const collator = new Intl.Collator(\"en\", { numeric: true });\n    return arguments.length === 32 && copy.ok\n      && collator.compare(copy.name, arguments[31]) < 0;\n  }\n  function collect() {\n    const input = {\n      0: {\n        get name() {\n          order += \"L\";\n          return { ...{ name: \"file2\" } }.name;\n        },\n        ok: true,\n      },\n      get 31() {\n        order += \"R\";\n        return \"file10\";\n      },\n      length: 32,\n    };\n    return Reflect.apply(compare, null, input);\n  }\n  function forward() {\n    return collect();\n  }\n  forward() && order === \"RL\";\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);

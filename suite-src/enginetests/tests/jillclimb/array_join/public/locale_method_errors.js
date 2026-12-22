/*---
description: jillclimb array_join::public::locale_method_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const convert = Array.prototype.toLocaleString;\nconst mark = {};\nconst obj = {\n  length: 2,\n  get 1() {\n    throw 1;\n  },\n};\nfunction rejects(item) {\n  obj[0] = item;\n  try {\n    convert.call(obj);\n  } catch (e) {\n    return e instanceof TypeError;\n  }\n  return false;\n}\nconst refused = rejects(Object.create(null)) && rejects({ toLocaleString: 0 })\n  && rejects({\n    get toLocaleString() {\n      return {};\n    },\n  })\n  && rejects({\n    toLocaleString() {\n      return Symbol();\n    },\n  });\nobj[0] = {\n  get toLocaleString() {\n    throw mark;\n  },\n};\ntry {\n  convert.call(obj);\n  false;\n} catch (e) {\n  refused && e === mark;\n}\n"), "true");

;__ce.end(undefined);

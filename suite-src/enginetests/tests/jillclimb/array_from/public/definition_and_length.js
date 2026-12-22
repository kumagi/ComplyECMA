/*---
description: jillclimb array_from::public::definition_and_length
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let iter = {\n  next() {\n    return { value: 7 };\n  },\n  return() {\n    closed = true;\n    throw 99;\n  },\n};\niter[Symbol.iterator] = function() {\n  return this;\n};\nlet closed = false, target = {};\nObject.defineProperty(target, \"0\", { value: 0 });\nfunction C() {\n  return target;\n}\nlet failed = false;\ntry {\n  Array.from.call(C, iter);\n} catch (e) {\n  failed = e instanceof TypeError && closed && target[0] === 0;\n}\ntarget = {\n  set length(n) {\n    throw this;\n  },\n};\niter.next = function() {\n  return { done: true };\n};\nclosed = false;\ntry {\n  Array.from.call(C, iter);\n  false;\n} catch (e) {\n  failed && !closed && e === target;\n}\n"), "true");

;__ce.end(undefined);

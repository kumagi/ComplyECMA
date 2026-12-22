/*---
description: jillclimb operand::hooks::conversion_throw_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const sym = Symbol.toPrimitive;\nconst input = {};\nlet count = 0;\ninput[sym] = function() {\n  ++count;\n  throw input;\n};\nlet first = false;\ntry {\n  sym * input;\n} catch (e) {\n  first = count === 0 && e instanceof TypeError;\n}\ntry {\n  sym < input;\n} catch (e) {\n  first && count === 1 && e === input;\n}\n"), "true");

;__ce.end(undefined);

/*---
description: js_interpreter es2022_complete::Error_chain_with_RegExp_indices
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("          try {\n            const pattern = /error/d;\n            const text = 'no match here';\n            const match = pattern.exec(text);\n            if (!match) {\n              const parseError = new Error('Parse failed');\n              throw new TypeError('Match failed', { cause: parseError });\n            }\n          } catch (e) {\n            Object.hasOwn(e, 'cause') && e.cause.message\n          }\n        "), "Parse failed");

;__ce.end(undefined);

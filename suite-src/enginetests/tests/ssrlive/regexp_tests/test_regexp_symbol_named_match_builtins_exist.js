/*---
description: ssrlive/javascript regexp_tests::test_regexp_symbol_named_match_builtins_exist
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval(typeof RegExp.prototype[Symbol.match] === "function" &&
            typeof RegExp.prototype[Symbol.matchAll] === "function" &&
            typeof /abc/[Symbol.match]("abc") === "object" &&
            typeof /./[Symbol.matchAll]("") === "object", "true");
        

;__ce.end(undefined);

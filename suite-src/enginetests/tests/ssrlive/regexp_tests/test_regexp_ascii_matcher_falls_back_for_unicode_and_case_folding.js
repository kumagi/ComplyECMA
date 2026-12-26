/*---
description: ssrlive/javascript regexp_tests::test_regexp_ascii_matcher_falls_back_for_unicode_and_case_folding
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval([
                /é/.test("xé"),
                /a/.test("éa"),
                /FOO/i.test("foo"),
                /./u.test("😀")
            ].join("|"), "true|true|true|true");
        

;__ce.end(undefined);

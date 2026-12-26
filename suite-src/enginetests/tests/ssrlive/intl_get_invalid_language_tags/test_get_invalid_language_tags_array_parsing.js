/*---
description: ssrlive/javascript intl_get_invalid_language_tags::test_get_invalid_language_tags_array_parsing
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let getInvalidLanguageTags = [
            "",

            "i",

            "xx",

            "u",

            "ıd", // non-ASCII letters
            "en\u0000", // null-terminator sequence

            "pl-PL-pl",

            "cn-hans-CN",

            "en-12345-12345-en-US",

            "pt-u-ca-gregory-u-nu-latn",

            "es-419",

            "x-foo",

            "en  "
        ];

        checkEval(getInvalidLanguageTags.length, "13");
    

;__ce.end(undefined);

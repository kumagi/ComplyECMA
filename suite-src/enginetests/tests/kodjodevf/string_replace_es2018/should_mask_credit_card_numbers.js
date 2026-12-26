/*---
description: js_interpreter string_replace_es2018::should_mask_credit_card_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const regex = /(?<first>\d{4})(?<middle>\d{4})(?<third>\d{4})(?<last>\d{4})/;
        const result = '1234567890123456'.replace(regex, '****-****-****-$<last>');
        checkEval(result, "****-****-****-3456");
      

;__ce.end(undefined);

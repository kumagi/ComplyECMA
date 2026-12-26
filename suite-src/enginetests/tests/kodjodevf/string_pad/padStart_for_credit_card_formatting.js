/*---
description: js_interpreter string_pad::padStart_for_credit_card_formatting
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var last4 = '1234';
        checkEval(last4.padStart(16, '*'), "************1234");
      

;__ce.end(undefined);

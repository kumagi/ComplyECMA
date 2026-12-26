/*---
description: js_interpreter comment_asi::complex_case_from_original_test
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function processEmail(email) {
  var cleaned = email.trim().toLowerCase()
  var atIndex = cleaned.indexOf("@")
  return cleaned
}

var result = processEmail("test@example.com")
checkEval(result, "test@example.com");


;__ce.end(undefined);

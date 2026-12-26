/*---
description: ssrlive/javascript parser_and_tokenization::single_line_and_block_comments_ignored
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// leading comment
/* block comment */ let x = 7; checkEval(x, "7");

;__ce.end(undefined);

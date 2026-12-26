/*---
description: otto string::TestString_trimEnd
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"		abc\u000B".trimEnd()
;
checkEval(" abc ".trimEnd(), " abc");

			var a = "\u180Eabc \u000B "
			var b = a.trimEnd()
			checkEval(a.length + b.length, "11");
		

;__ce.end(undefined);

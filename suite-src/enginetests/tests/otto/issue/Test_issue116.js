/*---
description: otto issue::Test_issue116
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

			checkEval([1,-1].sort(function(a, b) {
				return a - b;
			}), "-1,1");
        

;__ce.end(undefined);

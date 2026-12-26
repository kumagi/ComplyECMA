/*---
description: otto issue::Test_issue266
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

			[0.5, 0.8, 0.2].sort(function(a, b) {
				return a - b;
			});
;

			checkEval([2147483647, -1, 1].sort(function(a, b) {
				return a - b;
			}), "-1,1,2147483647");
        

			checkEval([2e11, -2e11, 0].sort(function(a, b) {
				return a - b;
			}), "-200000000000,0,200000000000");
        

;__ce.end(undefined);

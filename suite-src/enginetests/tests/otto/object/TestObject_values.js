/*---
description: otto object::TestObject_values
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.values({ abc:"first_example", def:"second_example" })
;

			function abc() {
				this.abc = "first_example";
				this.def = "second_example";
			}
			checkEval(Object.values(new abc()), "first_example,second_example");
		

			function def() {
				this.ghi = "third_example"
			}
			def.prototype = new abc();
			checkEval(Object.values(new def()), "third_example");
		

			var arr = [1, 2, 3];
			checkEval(Object.values(arr), "1,2,3");
		

			var arr = [{"abc": "first_example"}, {"def": "second_example"}];
			checkEval(Object.values(arr), "[object Object],[object Object]");
		

;__ce.end(undefined);

/*---
description: otto object::TestObject_keys
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.keys({ abc:undefined, def:undefined })
;

            function abc() {
                this.abc = undefined;
                this.def = undefined;
            }
            checkEval(Object.keys(new abc()), "abc,def");
        

            function def() {
                this.ghi = undefined;
            }
            def.prototype = new abc();
            checkEval(Object.keys(new def()), "ghi");
        

            var ghi = Object.create(
                {
                    abc: undefined,
                    def: undefined
                },
                {
                    ghi: { value: undefined, enumerable: true },
                    jkl: { value: undefined, enumerable: false }
                }
            );
            checkEval(Object.keys(ghi), "ghi");
        

            checkEval((function(abc, def, ghi){
                return Object.keys(arguments)
            })(undefined, undefined), "0,1");
        

            checkEval((function(abc, def, ghi){
                return Object.keys(arguments)
            })(undefined, undefined, undefined, undefined), "0,1,2,3");
        

;__ce.end(undefined);

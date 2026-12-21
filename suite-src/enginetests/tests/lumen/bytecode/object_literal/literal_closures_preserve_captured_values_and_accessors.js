/*---
description: lumen bytecode::object_literal::tests::literal_closures_preserve_captured_values_and_accessors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

                function outer(x) {
                    return () => ({...x, get doubled(){return x.value*2},
                        set changed(v){x.value=v}, method(){return x.value}});
                }
                const source={value:3}; const closure=outer(source);
                const first=closure(); first.changed=7;
                const second=closure();
                if(first.value!==3 || first.doubled!==14 || first.method()!==7 ||
                   second.value!==7 || second===first) throw 'capture';
                function make(key) { return { [key](){return super.n + this.m}, get val(){return this.m}, set val(v){this.m=v} }; }
                const sym=Symbol("sum"), obj=make(sym);
                Object.setPrototypeOf(obj,{n:2}); obj.val=3;
                if(obj.val!==3 || obj[sym]()!==5 || obj[sym].name!=="[sum]") throw "method";
                Object.setPrototypeOf(obj,{n:5});
                if(obj[sym]()!==8) throw "home";
                checkEval('passed', "passed");
            

;__ce.end(undefined);

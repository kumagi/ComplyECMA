/*---
description: jillclimb vm_private::nested_classes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class Outer {
             static #a=5;
             #\u0062=2;
             inner() {
                 let outer=this;
                 return class {
                     #a=3;
                     sum() { return this.#a + outer.#b }
                 }
             }
             static read() { return this.#a }
         }
         let x=new Outer(), Inner=x.inner(), y=new Inner();
         checkEval(Outer.read()===5 && y.sum()===5, "true");

;__ce.end(undefined);

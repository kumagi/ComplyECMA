/*---
description: lumen tests::jit_closure_names_and_constructor_fields_are_instance_local
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function factory() {
                var Item = function(a, b) { this.first = a; this.second = b; };
                return Item;
            }
            var old = factory();
            Object.defineProperty(old, "name", { value: "changed" });
            var C = factory();
            var desc = Object.getOwnPropertyDescriptor(C, "name");
            function pair(a, b) { return new C(a, b); }
            var tail = null;
            for (var i = 0; i < 500; ++i) tail = pair({id: i}, tail);
            var short = new C("a"), extra = new C("b", tail, {});
            checkEval([old.name, C.name, desc.writable, desc.enumerable, desc.configurable,
             C.prototype.constructor === C, tail.first.id, tail.second.first.id,
             short.second === undefined, extra.second === tail].join("/"), "changed/Item/false/false/true/true/499/498/true/true");
            

;__ce.end(undefined);

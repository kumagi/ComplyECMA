/*---
description: lumen tests::object_methods_keep_home_for_arrows_parameters_and_eval
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function factory(x) {
            return {
                simple() { return x; },
                arrow() { return () => super.x; },
                arg(v = super.x) { return v; },
                dynamic() { return eval('super.x'); },
                get prop() { return super.x; },
                set prop(v) { super.x = v; }
            };
        }
        let o = factory(7);
        Object.setPrototypeOf(o, {x: 2});
        let read = o.arrow();
        let first = o.arg();
        Object.setPrototypeOf(o, {x: 4});
        let d = Object.getOwnPropertyDescriptor(o, 'prop');
        let plain = { plain() { return this; } };
        checkEval([first, read(), o.dynamic(), o.prop, o.simple(), o.simple.name,
         d.get.name, d.set.name, plain.plain.name, plain.plain() === plain,
         'prototype' in plain.plain].join(), "2,4,4,4,7,simple,get prop,set prop,plain,true,false");
    

;__ce.end(undefined);

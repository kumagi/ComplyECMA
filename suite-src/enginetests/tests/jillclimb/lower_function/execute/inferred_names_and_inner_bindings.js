/*---
description: jillclimb lower_function::execute::inferred_names_and_inner_bindings
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function inspect(
        C = ((class { static seen = this.name; static read() { return C } })),
        f = (function Inner() { return Inner })
    ) {
        const saved = C, original = f, key = Symbol('read');
        const object = { [key]: (() => saved.read()), indirect: (0, function(){}) };
        C = 42;
        f = null;
        return saved.seen === 'C' && original.name === 'Inner' && original() === original &&
            object[key].name === '[read]' && object[key]() === 42 && object.indirect.name === '';
    } checkEval(inspect(), "true");

;__ce.end(undefined);

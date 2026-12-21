/*---
description: lumen tests::ordinary_function_properties_survive_collection_and_redefinition
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function make() { return function F(x, y) { this.x = x; }; }
        var first = make(), second = make(), held = first.prototype;
        var untouched = make();
;

        var descriptor = Object.getOwnPropertyDescriptor(second, "prototype");
        var keys = Object.getOwnPropertyNames(second).join(",");
        var other = second.prototype;
        second.prototype = { changed: true };
        checkEval([first.prototype === held, held.constructor === first,
         other !== held, other.constructor === second,
         (new second()).changed, (new first(42)).x,
         descriptor.writable, descriptor.enumerable, descriptor.configurable,
         untouched.length, untouched.name, untouched.prototype.constructor === untouched,
         keys].join("/"), "true/true/true/true/true/42/true/false/false/2/F/true/length,name,prototype");
    

;__ce.end(undefined);

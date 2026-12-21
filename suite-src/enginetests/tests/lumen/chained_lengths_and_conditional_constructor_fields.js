/*---
description: lumen chained_lengths_and_conditional_constructor_fields
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function lengthOf(o) { return o.text.length; }
        function Item(text, extra) {
            this.text = text; this.a = 1; this.b = 2;
            if (extra) { this.c = 3; this.d = 4; }
        }
        for (let i = 0; i < 500; i++) {
            const item = new Item('hello', i % 2);
            if (lengthOf(item) !== 5 || ('d' in item) !== !!(i % 2)) throw 'warm';
        }
        let calls = 0;
        Object.defineProperty(Item.prototype, 'c', {set(v) { calls += v; }});
        const item = new Item('a😀é', true);
        const temporary = {get text() { return 'x' + calls; }};
        const out = [calls, Object.hasOwn(item,'c'), item.d, lengthOf(item),
                     lengthOf(temporary), lengthOf({text:''}), lengthOf({text:[1,2,3]})];
        try { lengthOf({text:null}); } catch (e) { out.push(e instanceof TypeError); }
        checkEval(out.join('/'), "3/false/4/4/2/0/3/true");
    

;__ce.end(undefined);

/*---
description: lumen tests::interpreted_literals_preserve_order_holes_and_home_object
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const log = [];
        const put = x => {log.push(x);return x};
        const data = [put(1), put(2), put(3)];
        const sparse = [, ...data];
        function names(){return ["a","b","c"];}
        const first = names();
        first[0] = "changed";
        if(names().join() !== "a,b,c") throw "shared";
        const obj = {data, get value(){return super.x}, m(){return super.x+1}};
        Object.setPrototypeOf(obj, {x: 4});
        const before = obj.value;
        Object.setPrototypeOf(obj, {x: 5});
        checkEval([log.join(""), 0 in sparse, sparse[3], before, obj.value, obj.m()].join(), "123,false,3,4,5,6");
    

;__ce.end(undefined);

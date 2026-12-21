/*---
description: lumen tests::descriptor_inheritance_and_getter_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const proto = {value: 4, configurable: true, writable: false};
        const d = Object.create(proto);
        d.enumerable=true; d.writable=true;
        const obj=Object.defineProperty({}, "x", d);
        obj.x++;
        let seen="";
        const dynamic = {get enumerable(){seen+="e"; this.value=9;return true},
                         get configurable(){seen+="c";return false}};
        Object.defineProperty(obj,"y",dynamic);
        checkEval([obj.x,obj.y,seen,Object.keys(obj).join()].join("/"), "5/9/ec/x,y");
    

;__ce.end(undefined);

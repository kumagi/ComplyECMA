/*---
description: lumen tests::date_setter_order_and_invalid
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var called=false;
            try { Date.prototype.setHours.call({}, {valueOf(){called=true;return 0;}}); } catch(e){}
            called
;

            var dt=new Date(NaN);
            var r=dt.setHours({valueOf(){ dt.setTime(0); return 1; }});
            checkEval([Number.isNaN(r), dt.getTime()].join(','), "true,0");
        

;__ce.end(undefined);

/*---
description: lumen adjacent_searches_preserve_state_and_fall_back_before_effects
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var rx=/(a)/g, other=rx, first=["a","ab","aa"], second=["","a","ab"], hits=0;
        function scan() {
            for(var j=0;j<3;j++) rx.exec(first[j]);
            for(j=1;j<3;j++) other.exec(second[j]);
            for(j=0;j<2;j++){ /z/.exec(first[j]); }
            return [j,rx.lastIndex,other.lastIndex,RegExp.lastMatch,RegExp.$1,RegExp.input,hits].join(",");
        }
        for(var n=0;n<80;n++)scan();
        var a=scan();
        first[0]="z";
        var b=scan();
        Object.defineProperty(second,"1",{get:function(){hits++; return rx.lastIndex?"a":"b";}});
        var c=scan();
        other=/b/g;
        checkEval([a,b,c,scan()].join("/"), "2,1,1,a,a,ab,0/2,1,1,z,,z,0/2,1,1,z,,z,1/2,2,2,z,,z,2");
        

;__ce.end(undefined);

/*---
description: lumen string_range_validation_expires_when_an_element_changes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var words=["one","two","three"], pattern=/o/g, calls=0;
        function matchAll(){
            for(var j=0;j<3;j++) pattern.exec(words[j]);
            return [calls,pattern.lastIndex,RegExp.input].join(",");
        }
        for(var k=0;k<100;k++)matchAll();
        words[1]={toString:function(){calls++;return "oooo";}};
        var first=matchAll();
        words[1]="two";
        var second=matchAll();
        Object.defineProperty(words,"2",{get:function(){calls++;return "four";}});
        checkEval([first,second,matchAll()].join("/"), "1,0,oooo/1,0,two/2,0,two");
        

;__ce.end(undefined);

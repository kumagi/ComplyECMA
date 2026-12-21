/*---
description: lumen field_transfers_respect_aliases_descriptors_and_final_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var src={item:null}, dst={item:null}, hits=0;
        function copy(a,b){ b.item=a.item; return b.item; }
        for(var n=0;n<120;n++){src.item={v:n};copy(src,dst);copy(dst,dst);}
        var a=copy(src,dst).v;
        dst.item={v:1};
        src.item=-0;
        var b=1/copy(src,dst);
        src.item="text";
        var c=copy(src,dst);
        Object.defineProperty(dst,"item",{value:42,writable:false,configurable:true});
        var d=copy(src,dst);
        Object.defineProperty(dst,"item",{set:function(x){hits+=x.length;},get:function(){return hits;}});
        checkEval([a,b,c,d,copy(src,dst),hits].join(","), "119,-Infinity,text,42,4,4");
        

;__ce.end(undefined);

/*---
description: lumen borrowed_lookup_retries_with_the_original_receiver_and_index_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function check(v){if(!v)throw Error("lookup")}
        function invoke(o,x){return o.calls[o.key](x)}
        function read(o,key){return o.bytes[key]}
        function first(){return this.bytes[0]}
        let a=[function(x){return this.label+x}], b=[function(x){return x+this.label}];
        a.label="old"; b.label="new";
        let o={calls:a,key:0,bytes:new Uint8Array([21,44]),first};
        for(let i=0;i<600;i++){
            check(invoke(o,i)==="old"+i && read(o,i&1)===(i&1?44:21) && o.first()===21);
        }
        let effects="";
        Object.defineProperty(o,"key",{get(){effects+="k";o.calls=b;return 0},configurable:true});
        check(invoke(o,17)==="old17" && effects==="k");
        Object.defineProperty(b,"0",{get(){effects+="g";return function(x){return this===b && x}}});
        check(invoke(o,18)===18 && effects==="kkg");
        let old=o.bytes;
        check(read(o,{toString(){o.bytes=null;effects+="v";return 1}})===44 && effects==="kkgv");
        o.bytes=old; old.buffer.transfer();
        check(o.first()===undefined);
        o.bytes=[31,,54];
        Object.setPrototypeOf(o.bytes,{get 1(){effects+="p";return this[0]}});
        check(read(o,1)===31 && effects==="kkgvp");
        checkEval("passed", "passed");
        

;__ce.end(undefined);

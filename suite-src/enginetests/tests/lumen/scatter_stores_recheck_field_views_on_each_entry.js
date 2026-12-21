/*---
description: lumen scatter_stores_recheck_field_views_on_each_entry
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function scatter(o,n,offset) {
            for (let i=0;i<n;++i) o.data[(i*7)+offset]=i*109.5;
        }
        let obj={data:new Uint8Array(8192)};
        for(let k=0;k<24;k++)scatter(obj,1000,k&3);
        if(obj.data[703]!==198)throw 'initial';
        let view=new Uint16Array(80);
        obj.data=view;
        scatter(obj,30,-7);
        if(view[0]!==109||view[70]!==1204)throw 'offset';
        for(let key of [NaN, Infinity,-Infinity,0.5,1e20])scatter(obj,20,key);
        if(Object.keys(view).length!==80||view[0]!==109)throw 'invalid keys';
        let buf=new ArrayBuffer(64,{maxByteLength:256});
        obj.data=new Uint8Array(buf);
        scatter(obj,32,0);
        buf.resize(0); scatter(obj,32,0);
        buf.resize(128);scatter(obj,32,0);
        if(obj.data[70]!==71)throw 'resize';
        let calls=0;
        Object.defineProperty(obj,'data',{get(){calls++;return view;}});
        scatter(obj,200,0);
        if(calls!==200)throw 'effects';
        let plain={data:[]};
        scatter(plain,3,0.5);
        if(plain.data['7.5']!==109.5)throw 'ordinary keys';
        checkEval('passed', "passed");
        

;__ce.end(undefined);

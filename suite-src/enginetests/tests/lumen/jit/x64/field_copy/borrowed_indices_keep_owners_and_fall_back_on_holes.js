/*---
description: lumen jit::x64::field_copy::borrowed_indices_keep_owners_and_fall_back_on_holes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function nested(o,k,t){ t=o.arr[k];return t; }
        function replace(a,k){ a=a[k];return a; }
        let log=[], q={}, a=[q,-0,NaN,4,5],o={arr:a};
        for(let i=0;i<800;i++){
            let k=i%5;
            if(!Object.is(nested(o,k,q),a[k])||!Object.is(replace(a,k),a[k]))throw i;
        }
        log.push(replace(a,-0)===q);
        delete a[0];
        Object.setPrototypeOf(a,{get 0(){log.push("proto");return 7}});
        log.push(nested(o,0,1));
        Object.defineProperty(a,2,{get(){log.push('get');throw 6}});
        try{replace(a,2)}catch(e){log.push(e)}
        log.push(nested(o,{toString(){o.arr=[11];return '3'}},a),o.arr[0]);
        log.push(replace(new Proxy(a,{get(t,k){log.push(k);return 13}}),1));
        let view=new Float64Array([4,-0,NaN]);
        for(let i=0;i<300;i++){
            let k=i%3;
            if(!Object.is(replace(view,k),view[k])||!Object.is(nested({arr:view},k,q),view[k]))throw "typed";
        }
        log.push(replace([a],0)===a,replace({0:8},0),replace([9n],0));
        checkEval(log.join(','), "true,proto,7,get,6,4,11,1,13,true,8,9");
    

;__ce.end(undefined);

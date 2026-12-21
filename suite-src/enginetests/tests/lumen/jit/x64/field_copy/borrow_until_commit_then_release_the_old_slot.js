/*---
description: lumen jit::x64::field_copy::borrow_until_commit_then_release_the_old_slot
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function replace(a,old){old=a.link.value;return old}
            const root={link:{value:0}}, symbol=Symbol('s'), shared={};
            const list=[false,true,0,-0,NaN,null,undefined,root,shared,symbol,'str',1n];
            for(let i=0;i<1000;i++){
                let v=list[i%list.length];
                root.link.value=v;
                if(!Object.is(replace(root,list[(i+1)%list.length]),v)) throw 'value';
                if(!Object.is(replace(root,{}),v))throw 'owner';
            }
            let log=[];
            root.link={get value(){log.push('read');return root}};
            log.push(replace(root,root)===root);
            root.link=new Proxy(shared,{get(t,k){log.push(k);throw 9}});
            try{replace(root,shared)}catch(e){log.push(e)}
            checkEval(log.join(','), "read,true,value,9");
        

;__ce.end(undefined);

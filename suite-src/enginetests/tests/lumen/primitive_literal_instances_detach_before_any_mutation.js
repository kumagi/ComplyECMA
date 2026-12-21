/*---
description: lumen primitive_literal_instances_detach_before_any_mutation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function make() { return [0,1,'shared',true,null,5,6,7,8,9]; }
        let first=make(), second=make(), out=[first===second];
        for(let i=0;i<80;i++){
            let a=make();
            switch(i%8){
                case 0: a[0]=i; break;
                case 1: a.push(11); break;
                case 2: a.pop(); break;
                case 3: delete a[1]; break;
                case 4: a.length=2; break;
                case 5: Object.defineProperty(a,'3',{get(){return i}}); break;
                case 6: a.reverse(); break;
                case 7: Object.freeze(a); break;
            }
            out.push(a.join(),make().join());
        }
        for(let n=0;n<50;n++) first['k'+n]=n;
        first[2]='different';
        second[3]=false;
        out.push(first.k40,second.k40,first.join(),second.join(),make().join());
        checkEval(out.join('|'), "false|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9,11|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8|0,1,shared,true,,5,6,7,8,9|0,,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1|0,1,shared,true,,5,6,7,8,9|0,1,shared,5,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|9,8,7,6,5,,true,shared,1,0|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|8,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9,11|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8|0,1,shared,true,,5,6,7,8,9|0,,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1|0,1,shared,true,,5,6,7,8,9|0,1,shared,13,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|9,8,7,6,5,,true,shared,1,0|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|16,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9,11|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8|0,1,shared,true,,5,6,7,8,9|0,,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1|0,1,shared,true,,5,6,7,8,9|0,1,shared,21,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|9,8,7,6,5,,true,shared,1,0|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|24,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9,11|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8|0,1,shared,true,,5,6,7,8,9|0,,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1|0,1,shared,true,,5,6,7,8,9|0,1,shared,29,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|9,8,7,6,5,,true,shared,1,0|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|32,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9,11|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8|0,1,shared,true,,5,6,7,8,9|0,,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1|0,1,shared,true,,5,6,7,8,9|0,1,shared,37,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|9,8,7,6,5,,true,shared,1,0|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|40,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9,11|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8|0,1,shared,true,,5,6,7,8,9|0,,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1|0,1,shared,true,,5,6,7,8,9|0,1,shared,45,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|9,8,7,6,5,,true,shared,1,0|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|48,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9,11|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8|0,1,shared,true,,5,6,7,8,9|0,,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1|0,1,shared,true,,5,6,7,8,9|0,1,shared,53,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|9,8,7,6,5,,true,shared,1,0|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|56,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9,11|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8|0,1,shared,true,,5,6,7,8,9|0,,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1|0,1,shared,true,,5,6,7,8,9|0,1,shared,61,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|9,8,7,6,5,,true,shared,1,0|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|64,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9,11|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8|0,1,shared,true,,5,6,7,8,9|0,,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1|0,1,shared,true,,5,6,7,8,9|0,1,shared,69,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|9,8,7,6,5,,true,shared,1,0|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|72,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9,11|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8|0,1,shared,true,,5,6,7,8,9|0,,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1|0,1,shared,true,,5,6,7,8,9|0,1,shared,77,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|9,8,7,6,5,,true,shared,1,0|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9|40||0,1,different,true,,5,6,7,8,9|0,1,shared,false,,5,6,7,8,9|0,1,shared,true,,5,6,7,8,9");
    

;__ce.end(undefined);

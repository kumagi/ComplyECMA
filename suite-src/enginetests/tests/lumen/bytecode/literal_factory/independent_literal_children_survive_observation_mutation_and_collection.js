/*---
description: lumen bytecode::literal_factory::tests::independent_literal_children_survive_observation_mutation_and_collection
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function grow(n,s) {
                if(n<1) return {list:[1,2,3],text:s+"!"};
                return {a:grow(n-1,s), b:grow(n-1,s), c:n*2};
            }
            for(let i=0;i<80;i++)grow(3,"test");
            var tree=grow(3,"tree");
            "warm"
;

            var first=tree.a;
            checkEval([first===tree.a,first!==tree.b,first.b!==tree.b.a,first.b.a.list!==tree.b.a.a.list,
                Object.keys(tree),Object.getPrototypeOf(tree.a)===Object.prototype].join("/"), "true/true/true/true/a,b,c/true");
        

            function check(a){return a.b.a.list[1];}
            for(var k=0;k<100;k++) check(first);
            tree.a.b.a.list[1]="edit";
            tree.b.c=44;
            delete tree.a.c;
            Object.defineProperty(tree.a.a,"q",{value:55,enumerable:true});
            Object.freeze(tree.a.b);
            checkEval([check(first),JSON.stringify(tree)].join("/"), "edit/{\"a\":{\"a\":{\"a\":{\"list\":[1,2,3],\"text\":\"tree!\"},\"b\":{\"list\":[1,2,3],\"text\":\"tree!\"},\"c\":2,\"q\":55},\"b\":{\"a\":{\"list\":[1,\"edit\",3],\"text\":\"tree!\"},\"b\":{\"list\":[1,2,3],\"text\":\"tree!\"},\"c\":2}},\"b\":{\"a\":{\"a\":{\"list\":[1,2,3],\"text\":\"tree!\"},\"b\":{\"list\":[1,2,3],\"text\":\"tree!\"},\"c\":2},\"b\":{\"a\":{\"list\":[1,2,3],\"text\":\"tree!\"},\"b\":{\"list\":[1,2,3],\"text\":\"tree!\"},\"c\":2},\"c\":44},\"c\":6}");
        

            var original=grow, count=0;
            grow=function(n,x){count++; return n;};
            checkEval([JSON.stringify(original(4,"x")),count].join("/"), "{\"a\":3,\"b\":3,\"c\":8}/2");
        

            grow=original;
            var input={toString:function(){count++;return "side";}};
            var result=grow(2,input);
            result.self=result;
            checkEval([result.a.a.text,count,result.self===result].join("/"), "side!/6/true");
        

;__ce.end(undefined);

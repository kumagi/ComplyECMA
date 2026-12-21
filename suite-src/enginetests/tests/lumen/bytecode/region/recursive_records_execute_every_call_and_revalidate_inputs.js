/*---
description: lumen bytecode::region::tests::recursive_records_execute_every_call_and_revalidate_inputs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var visits=0;
        function Link(head,tail){this.head=head;this.tail=tail}
        function cloneList(x){
            ++visits;
            if(!(x instanceof Link)) return null;
            return new Link(x.head,cloneList(x.tail));
        }
        function sum(x){
            var total=0;
            while(x!==null){total=total+x.head;x=x.tail}
            return total;
        }
        function compute(x){return sum(cloneList(x))}
        var root=new Link(4,new Link(6,null)), result=0;
        for(var j=0;j<60;j++)result+=compute(root);
        root.tail.head=7;
        [result,compute(root),visits].join("/")
;

        var reads=0;
        Object.defineProperty(root, "head",{get:function(){++reads;return 9}});
        checkEval([compute(root),visits,reads].join("/"), "16/186/1");
    

        root=new Link(1,null);
        var old=sum;
        sum=function(x){return old(x)+20};
        checkEval([compute(root),visits].join("/"), "21/188");
    

;__ce.end(undefined);

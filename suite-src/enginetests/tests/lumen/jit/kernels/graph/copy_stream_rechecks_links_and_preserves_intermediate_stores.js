/*---
description: lumen jit::kernels::graph::tests::copy_stream_rechecks_links_and_preserves_intermediate_stores
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n        var config={positive:1};\n        function Pin(x){this.x=x}\n        function Relay(a,b){this.a=a;this.b=b;this.dir=1}\n        Relay.prototype.source=function(){return this.dir==config.positive?this.a:this.b};\n        Relay.prototype.target=function(){return this.dir==config.positive?this.b:this.a};\n        Relay.prototype.send=function(){this.target().x=this.source().x};\n        function Network(){this.relays=new Array()}\n        Network.prototype.fire=function(){\n            for(var i=0;i<this.relays.length;i++){var r=this.relays[i];r.send()}\n        };\n        function compute(n,cut){\n            var net=new Network(),root=new Pin(0),prev=root,other=new Pin(23);\n            for(var i=0;i<n;i++){\n                var node=new Pin(i);\n                net.relays.push(new Relay(prev,node));\n                prev=node\n            }\n            net.relays.push(new Relay(prev,root));\n            for(var j=0;j<5;j++){\n                root.x=j+1;\n                net.fire();\n                if(j==1)net.relays[cut].a=other\n            }\n            return root.x+net.relays[0].b.x+prev.x\n        }\n        for(var warm=0;warm<150;warm++)compute(12,3)\n    "), "51");

;__ce.end(undefined);

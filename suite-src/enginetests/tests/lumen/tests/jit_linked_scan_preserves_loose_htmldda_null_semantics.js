/*---
description: lumen tests::jit_linked_scan_preserves_loose_htmldda_null_semantics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function loose(next){var peek;while((peek=next.link)!=null)next=peek;return [next,peek]}
             function strict(next){var peek;while((peek=next.link)!==null)next=peek;return [next,peek]}
             for(var i=0;i<600;i++){var tail={link:null},head={link:tail};loose(head);strict(head)}
             var dda=$262.IsHTMLDDA;dda.link=null;var head={link:dda};var a=loose(head),b=strict(head);
             checkEval([a[0]===head,a[1]===dda,b[0]===dda,b[1]===null].join('|'), "true|true|true|true");

;__ce.end(undefined);

/*---
description: go-quickjs TestDestructuringResolvesTargetsFirst
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = []
		  var sourceKey = {toString: function () { log.push("sourceKey"); return "p" }}
		  var source = {get p() { log.push("get source"); return undefined }}
		  var env = new Proxy({}, {
		    has: function (t, pk) { log.push("binding::" + String(pk)); return false }
		  })
		  var defaultValue = 0
		  var varTarget
		  with (env) { var {[sourceKey]: varTarget = defaultValue} = source }
		  checkEval(log.join(","), "binding::source,binding::sourceKey,sourceKey,binding::varTarget,get source,binding::defaultValue");

;__ce.end(undefined);

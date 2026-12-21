/*---
description: go-quickjs TestProxyRevocable
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n\t\tconst {proxy, revoke} = Proxy.revocable({a:1}, {});\n\t\tconst before = proxy.a;\n\t\trevoke();\n\t\ttry { proxy.a; \"not reached\" } catch (e) { before + \",revoked\" }"), "1,revoked");

;__ce.end(undefined);

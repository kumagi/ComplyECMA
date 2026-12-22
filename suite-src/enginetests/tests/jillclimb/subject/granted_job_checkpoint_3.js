/*---
description: jillclimb subject::granted_job_checkpoint_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(typeof runQueuedPromiseJobs === "undefined"
  && typeof detachArrayBuffer === "undefined", "true");


;__ce.end(undefined);

/*---
description: lumen tests::jit_scheduler_fast_loop_rechecks_after_generic_calls_and_budget
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'scheduler fast loop: ' + message;
        }
        function directDevice(scheduler, link, id) {
          var task = new DeviceTask(scheduler);
          var tcb = new TaskControlBlock(link, id, 1, null, task);
          tcb.state = STATE_RUNNING;
          return tcb;
        }

        // A direct Device suspend enters the internal continuation. The unknown task in the
        // middle must clear it before user code replaces a shell method; the following Device
        // iteration must observe that replacement through ordinary replay.
        var scheduler = new Scheduler();
        var tail = directDevice(scheduler, null, ID_DEVICE_B);
        var originalHeld = TaskControlBlock.prototype.isHeldOrSuspended;
        var heldCalls = 0;
        var mutator = new TaskControlBlock(tail, ID_WORKER, 2, null, {
          run: function() {
            TaskControlBlock.prototype.isHeldOrSuspended = function() {
              heldCalls++;
              return originalHeld.call(this);
            };
            return tail;
          }
        });
        mutator.state = STATE_RUNNING;
        var head = directDevice(scheduler, mutator, ID_DEVICE_A);
        scheduler.list = head;
        scheduler.schedule();
        TaskControlBlock.prototype.isHeldOrSuspended = originalHeld;
        check(heldCalls >= 2, 'generic call invalidates cached method');
        check(head.state === STATE_SUSPENDED && tail.state === STATE_SUSPENDED,
              'both direct devices suspended');
        check(scheduler.currentTcb === null, 'generic chain completed');

        // More than one 1024-transition epoch forces a canonical full-shell re-guard without
        // growing a native frame per iteration or losing any TCB owner.
        var longScheduler = new Scheduler(), chain = null, tcbs = [];
        for (var n = 0; n < 1100; n++) {
          chain = directDevice(longScheduler, chain,
                               (n & 1) ? ID_DEVICE_A : ID_DEVICE_B);
          tcbs.push(chain);
        }
        longScheduler.list = chain;
        longScheduler.schedule();
        var suspended = 0;
        for (var n = 0; n < tcbs.length; n++) {
          if (tcbs[n].state === STATE_SUSPENDED) suspended++;
        }
        check(suspended === tcbs.length, 'budget re-entry preserves every state');
        check(longScheduler.currentTcb === null, 'budget chain completed');
        'ok'
        
});

;__ce.end(undefined);

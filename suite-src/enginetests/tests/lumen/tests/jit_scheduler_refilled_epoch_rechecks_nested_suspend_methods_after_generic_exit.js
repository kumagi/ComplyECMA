/*---
description: lumen tests::jit_scheduler_refilled_epoch_rechecks_nested_suspend_methods_after_generic_exit
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'scheduler nested epoch: ' + message;
        }
        function directDevice(scheduler, link, id) {
          var task = new DeviceTask(scheduler);
          var tcb = new TaskControlBlock(link, id, 1, null, task);
          tcb.state = STATE_RUNNING;
          return tcb;
        }

        var scheduler = new Scheduler();
        var tail = directDevice(scheduler, null, ID_DEVICE_B);
        var tailTask = tail.task;
        var originalSuspend = Scheduler.prototype.suspendCurrent;
        var originalMark = TaskControlBlock.prototype.markAsSuspended;
        var suspendHits = 0, suspendState = -1, suspendId = -1;
        var suspendThis = false, suspendCurrent = false;
        var markHits = 0, markState = -1, markThis = false, markCurrent = false;

        // This unknown task runs only after the direct prefix has crossed and refilled the 1024
        // transition epoch. Replacing both nested methods must invalidate that refilled epoch
        // before the returned Device reaches its null-packet suspend path.
        var mutator = new TaskControlBlock(tail, ID_WORKER, 1, null, {
          run: function() {
            Scheduler.prototype.suspendCurrent = function() {
              suspendHits++;
              suspendState = this.currentTcb.state;
              suspendId = this.currentId;
              suspendThis = this === scheduler;
              suspendCurrent = this.currentTcb === tail;
              return originalSuspend.call(this);
            };
            TaskControlBlock.prototype.markAsSuspended = function() {
              markHits++;
              markState = this.state;
              markThis = this === tail;
              markCurrent = scheduler.currentTcb === this;
              return originalMark.call(this);
            };
            return tail;
          }
        });
        mutator.state = STATE_RUNNING;

        var prefix = new Array(1050), link = mutator;
        for (var n = 1049; n >= 0; n--) {
          prefix[n] = directDevice(
              scheduler, link, (n & 1) ? ID_DEVICE_A : ID_DEVICE_B);
          link = prefix[n];
        }
        scheduler.list = prefix[0];
        scheduler.schedule();

        Scheduler.prototype.suspendCurrent = originalSuspend;
        TaskControlBlock.prototype.markAsSuspended = originalMark;
        check(suspendHits === 1 && suspendState === STATE_RUNNING &&
              suspendId === ID_DEVICE_B && suspendThis && suspendCurrent,
              'changed suspend entered once with live current');
        check(markHits === 1 && markState === STATE_RUNNING &&
              markThis && markCurrent,
              'changed mark entered once after suspend');
        check(tail.state === STATE_SUSPENDED && tail.task === tailTask &&
              tailTask.scheduler === scheduler,
              'tail state and owners');

        var suspended = 0;
        for (var n = 0; n < prefix.length; n++) {
          if (prefix[n].state === STATE_SUSPENDED) suspended++;
        }
        check(suspended === prefix.length, 'direct prefix suspended once');
        check(prefix[1023].link === prefix[1024] &&
              prefix[1049].link === mutator && mutator.link === tail,
              'prefix and tail links retained');
        check(scheduler.list === prefix[0] && scheduler.currentId === ID_DEVICE_B &&
              scheduler.currentTcb === null,
              'refilled session completed');
        'ok'
        
});

;__ce.end(undefined);

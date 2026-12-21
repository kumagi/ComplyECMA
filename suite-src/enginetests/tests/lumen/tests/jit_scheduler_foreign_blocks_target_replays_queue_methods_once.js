/*---
description: lumen tests::jit_scheduler_foreign_blocks_target_replays_queue_methods_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'scheduler foreign target: ' + message;
        }

        var scheduler = new Scheduler();
        var deviceTask = new DeviceTask(scheduler);
        var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
        packet.a1 = 113;
        deviceTask.v1 = packet;
        var source = new TaskControlBlock(
            null, ID_DEVICE_A, 2, null, deviceTask);
        source.state = STATE_RUNNING;

        var target = new TaskControlBlock(null, ID_WORKER, 3, null, {
          run: function() { throw 'held foreign target ran'; }
        });
        target.state = STATE_SUSPENDED | STATE_HELD;
        var ordinary = new TaskControlBlock(null, ID_WORKER, 3, null, {});
        ordinary.state = STATE_SUSPENDED | STATE_HELD;
        var ownLayout = Object.keys(target).join('|');
        check(ownLayout === Object.keys(ordinary).join('|'), 'same own layout fixture');

        // The target comes from Scheduler.blocks and keeps the ordinary TCB own layout, but its
        // immediate prototype overrides both queue methods. A cached standard-TCB method epoch
        // must reject before queue/check writes and replay each foreign method exactly once.
        var foreign = Object.create(TaskControlBlock.prototype);
        var originalCheck = TaskControlBlock.prototype.checkPriorityAdd;
        var originalMark = TaskControlBlock.prototype.markAsRunnable;
        var checkHits = 0, checkTask = null, checkPacket = null;
        var checkCount = -1, checkQueue = 1, checkState = -1, checkId = -1;
        var markHits = 0, markQueue = null, markState = -1;
        foreign.checkPriorityAdd = function(task, value) {
          checkHits++;
          checkTask = task;
          checkPacket = value;
          checkCount = scheduler.queueCount;
          checkQueue = this.queue;
          checkState = this.state;
          checkId = value.id;
          return originalCheck.call(this, task, value);
        };
        foreign.markAsRunnable = function() {
          markHits++;
          markQueue = this.queue;
          markState = this.state;
          return originalMark.call(this);
        };
        Object.setPrototypeOf(target, foreign);
        check(Object.keys(target).join('|') === ownLayout &&
              Object.getPrototypeOf(target) === foreign &&
              target instanceof TaskControlBlock,
              'foreign immediate prototype fixture');

        scheduler.blocks[ID_WORKER] = target;
        scheduler.list = source;
        scheduler.schedule();
        check(checkHits === 1 && checkTask === source && checkPacket === packet &&
              checkCount === 1 && checkQueue === null &&
              checkState === (STATE_SUSPENDED | STATE_HELD) &&
              checkId === ID_DEVICE_A,
              'foreign check saw queue prefix once');
        check(markHits === 1 && markQueue === packet &&
              markState === (STATE_SUSPENDED | STATE_HELD),
              'foreign mark saw target publication once');
        check(deviceTask.v1 === null && source.state === STATE_RUNNING &&
              source.queue === null,
              'source Device effects');
        check(packet.link === null && packet.id === ID_DEVICE_A && packet.a1 === 113 &&
              scheduler.queueCount === 1,
              'packet queue effects');
        check(target.queue === packet &&
              target.state === (STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE),
              'foreign target state');
        check(Object.keys(target).join('|') === ownLayout &&
              Object.getPrototypeOf(target) === foreign,
              'foreign target identity retained');
        check(scheduler.currentId === ID_DEVICE_A && scheduler.currentTcb === null &&
              scheduler.list === source && scheduler.blocks[ID_WORKER] === target,
              'scheduler owners and completion');
        'ok'
        
});

;__ce.end(undefined);

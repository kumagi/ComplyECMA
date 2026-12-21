/*---
description: lumen tests::jit_scheduler_active_worker_packet_replays_changed_methods_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active worker packet methods: ' + message;
        }
        function oneWorker() {
          var scheduler = new Scheduler();
          var task = new WorkerTask(scheduler, ID_HANDLER_A, 24);
          var packet = new Packet(null, ID_WORKER, KIND_WORK);
          var worker = new TaskControlBlock(
              null, ID_WORKER, 1000, packet, task);
          var target = new TaskControlBlock(
              null, ID_HANDLER_B, 2000, null, new HandlerTask(scheduler));
          target.state = STATE_SUSPENDED | STATE_HELD;
          for (var id = 0; id < NUMBER_OF_IDS; id++) scheduler.blocks[id] = target;
          scheduler.blocks[ID_WORKER] = worker;
          scheduler.list = worker;
          return {
            scheduler: scheduler,
            task: task,
            worker: worker,
            target: target,
            packet: packet
          };
        }
        function checkComplete(one, targetState, label) {
          check(one.task.v1 === ID_HANDLER_B && one.task.v2 === 2,
                label + ' Worker numerics once');
          check(one.packet.a2.join(',') === '25,26,1,2',
                label + ' payload once');
          check(one.worker.queue === null && one.worker.state === STATE_RUNNING,
                label + ' source dequeue');
          check(one.scheduler.queueCount === 1 && one.target.queue === one.packet &&
                one.target.state === targetState, label + ' target publish');
          check(one.packet.link === null && one.packet.id === ID_WORKER &&
                one.scheduler.currentTcb === null, label + ' completion');
        }

        // TCB.run dequeues and updates state before looking up WorkerTask.run. A replacement must
        // therefore enter once after those effects, but before any Worker field or packet write.
        var originalWorkerRun = WorkerTask.prototype.run;
        var runHits = 0, runPacket = null, runState = -1, runQueue = 1;
        var runV1 = -1, runV2 = -1;
        WorkerTask.prototype.run = function(packet) {
          runHits++;
          runPacket = packet;
          runState = this.scheduler.currentTcb.state;
          runQueue = this.scheduler.currentTcb.queue;
          runV1 = this.v1;
          runV2 = this.v2;
          return originalWorkerRun.call(this, packet);
        };
        var changedRun = oneWorker();
        changedRun.scheduler.schedule();
        WorkerTask.prototype.run = originalWorkerRun;
        check(runHits === 1 && runPacket === changedRun.packet &&
              runState === STATE_RUNNING && runQueue === null &&
              runV1 === ID_HANDLER_A && runV2 === 24,
              'changed run source-order entry');
        checkComplete(changedRun,
                      STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE,
                      'changed run');

        // queue is looked up after every Worker mutation. Its replacement also changes a state
        // name before delegating, so checkPriorityAdd must consume that new value in this call.
        var originalQueue = Scheduler.prototype.queue;
        var queueHits = 0, queueSawCurrent = false, queueCountAtEntry = -1;
        var queueV1 = -1, queueV2 = -1, queueId = -1, queuePayload = '';
        var oldRunnable = STATE_RUNNABLE;
        Scheduler.prototype.queue = function(packet) {
          queueHits++;
          queueSawCurrent = this.currentTcb === changedQueue.worker;
          queueCountAtEntry = this.queueCount;
          queueV1 = changedQueue.task.v1;
          queueV2 = changedQueue.task.v2;
          queueId = packet.id;
          queuePayload = packet.a2.join(',');
          STATE_RUNNABLE = 8;
          return originalQueue.call(this, packet);
        };
        var changedQueue = oneWorker();
        changedQueue.scheduler.schedule();
        Scheduler.prototype.queue = originalQueue;
        STATE_RUNNABLE = oldRunnable;
        check(queueHits === 1 && queueSawCurrent && queueCountAtEntry === 0 &&
              queueV1 === ID_HANDLER_B && queueV2 === 2 &&
              queueId === ID_HANDLER_B && queuePayload === '25,26,1,2',
              'changed queue sees Worker effects once');
        checkComplete(changedQueue, STATE_SUSPENDED | STATE_HELD | 8,
                      'changed queue');

        // checkPriorityAdd is looked up only after Scheduler.queue's prefix has committed, while
        // the target queue and state are still untouched.
        var originalCheck = TaskControlBlock.prototype.checkPriorityAdd;
        var checkHits = 0, checkCount = -1, checkPacketId = -1;
        var checkTargetQueue = 1, checkTargetState = -1, checkTask = null;
        TaskControlBlock.prototype.checkPriorityAdd = function(task, packet) {
          checkHits++;
          checkCount = changedCheck.scheduler.queueCount;
          checkPacketId = packet.id;
          checkTargetQueue = this.queue;
          checkTargetState = this.state;
          checkTask = task;
          return originalCheck.call(this, task, packet);
        };
        var changedCheck = oneWorker();
        changedCheck.scheduler.schedule();
        TaskControlBlock.prototype.checkPriorityAdd = originalCheck;
        check(checkHits === 1 && checkCount === 1 &&
              checkPacketId === ID_WORKER && checkTargetQueue === null &&
              checkTargetState === (STATE_SUSPENDED | STATE_HELD) &&
              checkTask === changedCheck.worker,
              'changed check sees queue prefix once');
        checkComplete(changedCheck,
                      STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE,
                      'changed check');

        // markAsRunnable is later again: target.queue has been published, but its state has not
        // yet changed. A replay after a partial native commit would make either observation fail.
        var originalMark = TaskControlBlock.prototype.markAsRunnable;
        var markHits = 0, markQueue = null, markState = -1;
        TaskControlBlock.prototype.markAsRunnable = function() {
          markHits++;
          markQueue = this.queue;
          markState = this.state;
          return originalMark.call(this);
        };
        var changedMark = oneWorker();
        changedMark.scheduler.schedule();
        TaskControlBlock.prototype.markAsRunnable = originalMark;
        check(markHits === 1 && markQueue === changedMark.packet &&
              markState === (STATE_SUSPENDED | STATE_HELD),
              'changed mark source-order entry');
        checkComplete(changedMark,
                      STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE,
                      'changed mark');
        'ok'
        
});

;__ce.end(undefined);

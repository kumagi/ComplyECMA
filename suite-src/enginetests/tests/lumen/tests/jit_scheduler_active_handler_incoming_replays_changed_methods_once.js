/*---
description: lumen tests::jit_scheduler_active_handler_incoming_replays_changed_methods_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active handler methods: ' + message;
        }
        function oneIncoming(payload) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a1 = 1;
          work.a2[1] = payload;
          var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
          var target = new TaskControlBlock(null, ID_WORKER, 3, null, {
            run: function() { throw 'held target ran'; }
          });
          target.state = STATE_SUSPENDED | STATE_HELD;
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, packet, handler);
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          handler.v1 = work;
          return {
            scheduler: scheduler, handler: handler, work: work, packet: packet,
            current: current, target: target, payload: payload
          };
        }
        function checkComplete(one, label) {
          check(one.current.queue === null && one.current.state === STATE_RUNNING,
                label + ' source dequeue');
          check(one.scheduler.currentId === ID_HANDLER_A &&
                one.scheduler.currentTcb === null, label + ' scheduler state');
          check(one.handler.v2 === null && one.work.a1 === 2 &&
                one.packet.a1 === one.payload, label + ' Handler writes');
          check(one.scheduler.queueCount === 1 && one.packet.link === null &&
                one.packet.id === ID_HANDLER_A, label + ' queue prefix');
          check(one.target.queue === one.packet &&
                one.target.state === (STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE),
                label + ' target publication');
        }

        // TaskControlBlock.run dequeues and writes currentId before resolving Handler.run.
        var originalRun = HandlerTask.prototype.run;
        var runCase, runHits = 0, runPacket = null, runQueue = 1;
        var runState = -1, runId = -1, runV2 = 1;
        HandlerTask.prototype.run = function(packet) {
          runHits++;
          runPacket = packet;
          runQueue = runCase.current.queue;
          runState = runCase.current.state;
          runId = runCase.scheduler.currentId;
          runV2 = this.v2;
          return originalRun.call(this, packet);
        };
        runCase = oneIncoming(71);
        runCase.scheduler.schedule();
        HandlerTask.prototype.run = originalRun;
        check(runHits === 1 && runPacket === runCase.packet && runQueue === null &&
              runState === STATE_RUNNING && runId === ID_HANDLER_A && runV2 === null,
              'run entry once');
        checkComplete(runCase, 'run');

        // The first addTo is still before Handler.v2 is published. An empty target avoids a
        // second addTo inside checkPriorityAdd, making this call count exact.
        var originalAdd = Packet.prototype.addTo;
        var addCase, addHits = 0, addQueue = 1, addLink = 1, addCurrent = false;
        Packet.prototype.addTo = function(queue) {
          addHits++;
          addQueue = queue;
          addLink = this.link;
          addCurrent = addCase.scheduler.currentTcb === addCase.current &&
                       addCase.current.queue === null;
          return originalAdd.call(this, queue);
        };
        addCase = oneIncoming(72);
        addCase.scheduler.schedule();
        Packet.prototype.addTo = originalAdd;
        check(addHits === 1 && addQueue === null && addLink === null && addCurrent,
              'addTo entry once');
        checkComplete(addCase, 'addTo');

        // Scheduler.queue is resolved after all Handler delivery writes, but before its own
        // queueCount/link/id prefix.
        var originalQueue = Scheduler.prototype.queue;
        var queueCase, queueHits = 0, queueCountAtEntry = -1;
        var queueV2 = 1, queueCount = -1, queueId = -1, queueLink = 1;
        Scheduler.prototype.queue = function(packet) {
          queueHits++;
          queueCountAtEntry = this.queueCount;
          queueV2 = queueCase.handler.v2;
          queueCount = queueCase.work.a1;
          queueId = packet.id;
          queueLink = packet.link;
          return originalQueue.call(this, packet);
        };
        queueCase = oneIncoming(73);
        queueCase.scheduler.schedule();
        Scheduler.prototype.queue = originalQueue;
        check(queueHits === 1 && queueCountAtEntry === 0 && queueV2 === null &&
              queueCount === 2 && queueId === ID_WORKER && queueLink === null &&
              queueCase.packet.a1 === 73, 'queue entry once');
        checkComplete(queueCase, 'queue');

        // checkPriorityAdd sees Scheduler.queue's prefix and no target mutation yet.
        var originalCheck = TaskControlBlock.prototype.checkPriorityAdd;
        var checkCase, checkHits = 0, checkTask = null, checkQueue = 1;
        var checkState = -1, checkId = -1, checkCount = -1;
        TaskControlBlock.prototype.checkPriorityAdd = function(task, packet) {
          checkHits++;
          checkTask = task;
          checkQueue = this.queue;
          checkState = this.state;
          checkId = packet.id;
          checkCount = checkCase.scheduler.queueCount;
          return originalCheck.call(this, task, packet);
        };
        checkCase = oneIncoming(74);
        checkCase.scheduler.schedule();
        TaskControlBlock.prototype.checkPriorityAdd = originalCheck;
        check(checkHits === 1 && checkTask === checkCase.current && checkQueue === null &&
              checkState === (STATE_SUSPENDED | STATE_HELD) &&
              checkId === ID_HANDLER_A && checkCount === 1, 'check entry once');
        checkComplete(checkCase, 'check');

        // markAsRunnable is later still: target.queue owns the packet while state is unchanged.
        var originalMark = TaskControlBlock.prototype.markAsRunnable;
        var markCase, markHits = 0, markQueue = null, markState = -1;
        TaskControlBlock.prototype.markAsRunnable = function() {
          markHits++;
          markQueue = this.queue;
          markState = this.state;
          return originalMark.call(this);
        };
        markCase = oneIncoming(75);
        markCase.scheduler.schedule();
        TaskControlBlock.prototype.markAsRunnable = originalMark;
        check(markHits === 1 && markQueue === markCase.packet &&
              markState === (STATE_SUSPENDED | STATE_HELD), 'mark entry once');
        checkComplete(markCase, 'mark');
        'ok'
        
});

;__ce.end(undefined);

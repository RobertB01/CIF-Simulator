/** Tuples. */


/** spec code generated from a CIF specification. */
class spec_class {
    /** specEnum declaration. It contains the single merged enum from the CIF model. */
    specEnum = Object.freeze({
        /** Literal "q1". */
        _q1: Symbol("q1"),

        /** Literal "q2". */
        _q2: Symbol("q2"),

        /** Literal "q3". */
        _q3: Symbol("q3"),

        /** Literal "q4". */
        _q4: Symbol("q4"),

        /** Literal "q5". */
        _q5: Symbol("q5"),

        /** Literal "q6". */
        _q6: Symbol("q6"),

        /** Literal "q7". */
        _q7: Symbol("q7")
    })

    /** Should execution timing information be provided? */
    doInfoExec = true;

    /** Should executed event information be provided? */
    doInfoEvent = true;

    /** Should print output be provided? */
    doInfoPrintOutput = true;

    /** Should state output be provided? */
    doStateOutput = false;

    /** Should transition output be provided? */
    doTransitionOutput = true;

    /** Whether the constants have been initialized already. */
    constantsInitialized = false;

    /** Whether the SVG copy and move declarations have been applied already. */
    svgCopiesAndMovesApplied = false;

    /** Whether this is the first time the code is (to be) executed. */
    firstExec;

    /** The names of all the events. */
    EVENT_NAMES = [
        "getMessage",
        "ignoreOB",
        "ignoreOG",
        "join",
        "moveEnded",
        "moveFW",
        "moveStop",
        "msgStop",
        "receiveAB",
        "receiveAG",
        "receiveBB",
        "receiveBG",
        "receiveOB",
        "receiveOG",
        "sendAB",
        "sendAG",
        "sendBB",
        "sendBG",
        "sendE",
        "sendOB",
        "sendOG",
        "setBlue",
        "setGreen",
        "setLeader",
        "startTimer",
        "timeout",
        "turnCCW",
        "turnCW"
    ];


    /** Variable 'time', tracks elapsed time for a session. */
    time;

    /**
     * The frequency in times per second, that the code should
     * be executed (if positive), or execute as fast as possible, that is
     * as many times per second as possible (if negative or zero).
     */
    frequency = 60;

    /**
     * Whether the next execution is the first execution of the session.
     * Used to initialize time-related variables for starting, pausing,
     * resuming or resetting each session.
     */
    first;

    /**
     * Whether the simulation is currently running, and should process
     * user input, or is paused.
     */
    playing;

    /** The start time of the current session. */
    startMilli;

    /**
     * The targeted end time of the current/next cycle, to ensure
     * that the duration of the cycle matches with the configured
     * frequency.
     */
    targetMilli;


    /** Discrete variable "Configuration". */
    Configuration_;

    /** Discrete variable "Equilibrium". */
    Equilibrium_;

    /** Discrete variable "FollowerCycle". */
    FollowerCycle_;

    /** Discrete variable "MessageReceiving". */
    MessageReceiving_;

    /** Discrete variable "MessageSending". */
    MessageSending_;

    /** Discrete variable "Movement". */
    Movement_;

    /** Discrete variable "NonFollowersMove". */
    NonFollowersMove_;

    /** Discrete variable "Relay". */
    Relay_;

    /** Discrete variable "SendOffer". */
    SendOffer_;

    /** Discrete variable "Timer". */
    Timer_;

    /** Discrete variable "Transmission". */
    Transmission_;


    /** SVG output elements. */


    /**
     * SVG input queue with functions for handling clicked SVG
     * input elements, from first clicked at the head of the array
     * to last clicked at the tail of the array.
     */
    svgInQueue;

    /**
     * The SVG input id corresponding to the SVG input element that
     * was clicked. Is 'null' if no SVG input element was clicked so
     * far, or all clicks have already been processed.
     */
    svgInId;

    /**
     * The 0-based index of the event corresponding to the SVG input
     * element that was clicked. Is '-1' if no SVG input element was
     * clicked so far, or all clicks have already been processed.
     */
    svgInEvent;

    /** SVG input click event handlers. */


    /** SVG input event setters. */


    /** Starts the simulation. */
    start() {
        if (!this.playing) {
            this.playing = true;
            this.exec();
        }
    }

    /** Stops the simulation. */
    stop() {
        if (this.playing) {
            this.playing = false;
        }
    }

    /** Resets the object to its initial state. */
    reset() {
        this.stop();
        this.firstExec = true;
        this.time = 0.0;
        this.first = true;
        this.timePaused = null;
        this.initState();
        this.initUI();
        this.updateUI();
    }

    /**
     * Execute the code once. Inputs are read, transitions are executed until
     * none are possible, outputs are written, etc.
     *
     * @param newTime The time in seconds, since the start of the first
     *      execution.
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    execOnce(newTime) {
        // Pre execution notification.
        this.preExec();

        // Update values of input variables.
        this.updateInputs();

        // Initialize the state.
        if (this.firstExec) {
            this.initState();
        }

        // Calculate time delta.
        var delta = newTime - this.time;

        // Update values of continuous variables.
        if (!this.firstExec) {
                        // No continuous variables, except variable 'time'.
        }

        // Update time.
        this.time = newTime;

        // Apply print declarations.
        if (this.firstExec) {
            // For 'initial' transition.
            if (this.doInfoPrintOutput) this.printOutput(-3, true);
            if (this.doInfoPrintOutput) this.printOutput(-3, false);
            if (this.doStateOutput) spec.log('Initial state: ' + spec.getStateText());
            if (this.doStateOutput || this.doTransitionOutput) this.log('');

        } else {
            // For 'post' of time transition.
            if (this.doInfoPrintOutput) this.printOutput(-2, false);
        }

        // Execute environment events and SVG input events as long as they are possible, emptying the SVG input queue.
        while (true) {
            // Handle next element from SVG input queue, if not already already processing one.
            if (this.svgInEvent == -1 && this.svgInQueue.length > 0) {
                var func = this.svgInQueue.shift(); // Remove head of the queue.
                func(); // Call function, to set the event to allow.
            }

            // Try to execute an SVG input mapping with updates for each environment event, and an edge for each SVG
            // input event.
            var anythingExecuted = false;



            // Stop if no SVG input mapping and no edge was executed, and no more SVG input clicks are to be processed.
            if (!anythingExecuted && this.svgInQueue.length == 0) {
                break;
            }
        }

        // Make sure all outstanding SVG input clicks have been processed.
        console.assert(this.svgInEvent == -1 && this.svgInQueue.length == 0);

        // Execute uncontrollable edges as long as they are possible.
        while (true) {
            // Try to execute an edge for each event.
            var edgeExecuted = false;

            // Event "moveEnded".
            anythingExecuted |= this.execEdge0();

            // Event "receiveAB".
            anythingExecuted |= this.execEdge1();

            // Event "receiveAG".
            anythingExecuted |= this.execEdge2();

            // Event "receiveBB".
            anythingExecuted |= this.execEdge3();

            // Event "receiveBG".
            anythingExecuted |= this.execEdge4();

            // Event "receiveOB".
            anythingExecuted |= this.execEdge5();

            // Event "receiveOG".
            anythingExecuted |= this.execEdge6();

            // Event "setBlue".
            anythingExecuted |= this.execEdge7();

            // Event "setGreen".
            anythingExecuted |= this.execEdge8();

            // Event "setLeader".
            anythingExecuted |= this.execEdge9();

            // Event "timeout".
            anythingExecuted |= this.execEdge10();

            // Stop if no edge was executed.
            if (!edgeExecuted) {
                break;
            }
        }

        // Execute controllable edges as long as they are possible.
        while (true) {
            // Try to execute an edge for each event.
            var edgeExecuted = false;

            // Event "getMessage".
            anythingExecuted |= this.execEdge11();

            // Event "ignoreOB".
            anythingExecuted |= this.execEdge12();

            // Event "ignoreOG".
            anythingExecuted |= this.execEdge13();

            // Event "join".
            anythingExecuted |= this.execEdge14();

            // Event "moveFW".
            anythingExecuted |= this.execEdge15();

            // Event "moveStop".
            anythingExecuted |= this.execEdge16();

            // Event "msgStop".
            anythingExecuted |= this.execEdge17();

            // Event "sendAB".
            anythingExecuted |= this.execEdge18();

            // Event "sendAG".
            anythingExecuted |= this.execEdge19();

            // Event "sendBB".
            anythingExecuted |= this.execEdge20();

            // Event "sendBG".
            anythingExecuted |= this.execEdge21();

            // Event "sendE".
            anythingExecuted |= this.execEdge22();

            // Event "sendOB".
            anythingExecuted |= this.execEdge23();

            // Event "sendOG".
            anythingExecuted |= this.execEdge24();

            // Event "startTimer".
            anythingExecuted |= this.execEdge25();

            // Event "turnCCW".
            anythingExecuted |= this.execEdge26();

            // Event "turnCW".
            anythingExecuted |= this.execEdge27();

            // Stop if no edge was executed.
            if (!edgeExecuted) {
                break;
            }
        }

        // Apply print declarations for 'pre' of time transition.
        if (this.doInfoPrintOutput) this.printOutput(-2, true);

        // Post execution notification.
        this.postExec();

        // Done.
        this.firstExec = false;
    }

    /**
     * Calls {@link #execWhile}, which repeatedly {@link #execOnce executes the code}.
     *
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    exec() {
        this.execWhile(1);
    }

    /**
     * Repeatedly {@link #execOnce executes the code}.
     *
     * @param delay The delay before executing, in milliseconds.
     *
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    execWhile(delay) {
        setTimeout(
            function () {
                // Pre execution timing.
                var now = Date.now();
                var preMilli = now;

                // On first execution, initialize variables for timing.
                if (spec.first) {
                    spec.first = false;
                    spec.startMilli = now;
                    spec.targetMilli = spec.startMilli;
                    preMilli = spec.startMilli;
                }

                // Handle pausing/playing.
                if (!spec.playing) {
                    spec.timePaused = now;
                    return;
                }

                if (spec.timePaused) {
                    spec.startMilli += (now - spec.timePaused);
                    spec.targetMilli += (now - spec.timePaused);
                    spec.timePaused = null;
                }

                // Get cycle time and current 'time'.
                var frequency = spec.frequency;
                var cycleMilli = (frequency <= 0) ? -1 : 1e3 / frequency;
                var timeMilli = preMilli - spec.startMilli;

                // Execute once.
                spec.execOnce(timeMilli / 1e3);

                // Post execution timing.
                var postMilli = Date.now();
                var duration = postMilli - preMilli;
                if (spec.doInfoExec) {
                    spec.infoExec(duration, cycleMilli);
                }

                // Ensure frequency.
                var remainderMilli = 0;
                if (frequency > 0) {
                    spec.targetMilli += cycleMilli;
                    remainderMilli = spec.targetMilli - postMilli;
                }

                // Execute again.
                spec.execWhile(remainderMilli > 0 ? remainderMilli : 0);
            },
        delay);
    }

    /**
     * Execute code for edge with index 0 and event "moveEnded".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge0() {
        try {
            var guard;
            try {
                guard = (spec.Movement_) == (spec.specEnum._q2);
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(4, true);
            if (this.doInfoEvent) this.infoEvent(4, true);

            try {
                spec.Movement_ = spec.specEnum._q1;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(4, false);
            if (this.doInfoPrintOutput) this.printOutput(4, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"moveEnded\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 1 and event "receiveAB".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge1() {
        try {
            var guard;
            try {
                guard = ((spec.MessageReceiving_) == (spec.specEnum._q2)) && (((spec.Relay_) == (spec.specEnum._q1)) || ((spec.Relay_) == (spec.specEnum._q2)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(8, true);
            if (this.doInfoEvent) this.infoEvent(8, true);

            try {
                spec.MessageReceiving_ = spec.specEnum._q1;
                if ((spec.Relay_) == (spec.specEnum._q1)) {
                    spec.Relay_ = spec.specEnum._q1;
                } else if ((spec.Relay_) == (spec.specEnum._q2)) {
                    spec.Relay_ = spec.specEnum._q3;
                }
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(8, false);
            if (this.doInfoPrintOutput) this.printOutput(8, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"receiveAB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 2 and event "receiveAG".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge2() {
        try {
            var guard;
            try {
                guard = ((spec.MessageReceiving_) == (spec.specEnum._q2)) && (((spec.Relay_) == (spec.specEnum._q1)) || ((spec.Relay_) == (spec.specEnum._q2)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(9, true);
            if (this.doInfoEvent) this.infoEvent(9, true);

            try {
                spec.MessageReceiving_ = spec.specEnum._q1;
                if ((spec.Relay_) == (spec.specEnum._q1)) {
                    spec.Relay_ = spec.specEnum._q1;
                } else if ((spec.Relay_) == (spec.specEnum._q2)) {
                    spec.Relay_ = spec.specEnum._q3;
                }
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(9, false);
            if (this.doInfoPrintOutput) this.printOutput(9, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"receiveAG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 3 and event "receiveBB".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge3() {
        try {
            var guard;
            try {
                guard = ((spec.MessageReceiving_) == (spec.specEnum._q2)) && ((((spec.Relay_) == (spec.specEnum._q1)) || ((spec.Relay_) == (spec.specEnum._q2))) && (((spec.SendOffer_) == (spec.specEnum._q1)) || ((spec.SendOffer_) == (spec.specEnum._q2))));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(10, true);
            if (this.doInfoEvent) this.infoEvent(10, true);

            try {
                spec.MessageReceiving_ = spec.specEnum._q1;
                if ((spec.Relay_) == (spec.specEnum._q1)) {
                    spec.Relay_ = spec.specEnum._q1;
                } else if ((spec.Relay_) == (spec.specEnum._q2)) {
                    spec.Relay_ = spec.specEnum._q3;
                }
                if ((spec.SendOffer_) == (spec.specEnum._q1)) {
                    spec.SendOffer_ = spec.specEnum._q1;
                } else if ((spec.SendOffer_) == (spec.specEnum._q2)) {
                    spec.SendOffer_ = spec.specEnum._q4;
                }
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(10, false);
            if (this.doInfoPrintOutput) this.printOutput(10, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"receiveBB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 4 and event "receiveBG".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge4() {
        try {
            var guard;
            try {
                guard = ((spec.MessageReceiving_) == (spec.specEnum._q2)) && ((((spec.Relay_) == (spec.specEnum._q1)) || ((spec.Relay_) == (spec.specEnum._q2))) && (((spec.SendOffer_) == (spec.specEnum._q1)) || ((spec.SendOffer_) == (spec.specEnum._q2))));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(11, true);
            if (this.doInfoEvent) this.infoEvent(11, true);

            try {
                spec.MessageReceiving_ = spec.specEnum._q1;
                if ((spec.Relay_) == (spec.specEnum._q1)) {
                    spec.Relay_ = spec.specEnum._q1;
                } else if ((spec.Relay_) == (spec.specEnum._q2)) {
                    spec.Relay_ = spec.specEnum._q3;
                }
                if ((spec.SendOffer_) == (spec.specEnum._q1)) {
                    spec.SendOffer_ = spec.specEnum._q1;
                } else if ((spec.SendOffer_) == (spec.specEnum._q2)) {
                    spec.SendOffer_ = spec.specEnum._q3;
                }
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(11, false);
            if (this.doInfoPrintOutput) this.printOutput(11, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"receiveBG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 5 and event "receiveOB".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge5() {
        try {
            var guard;
            try {
                guard = ((((spec.FollowerCycle_) == (spec.specEnum._q1)) || ((spec.FollowerCycle_) == (spec.specEnum._q2))) || (((spec.FollowerCycle_) == (spec.specEnum._q3)) || ((spec.FollowerCycle_) == (spec.specEnum._q7)))) && (((spec.MessageReceiving_) == (spec.specEnum._q2)) && (((spec.Relay_) == (spec.specEnum._q1)) || ((spec.Relay_) == (spec.specEnum._q2))));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(12, true);
            if (this.doInfoEvent) this.infoEvent(12, true);

            try {
                if ((spec.FollowerCycle_) == (spec.specEnum._q1)) {
                    spec.FollowerCycle_ = spec.specEnum._q1;
                } else if ((spec.FollowerCycle_) == (spec.specEnum._q2)) {
                    spec.FollowerCycle_ = spec.specEnum._q2;
                } else if ((spec.FollowerCycle_) == (spec.specEnum._q3)) {
                    spec.FollowerCycle_ = spec.specEnum._q5;
                } else if ((spec.FollowerCycle_) == (spec.specEnum._q7)) {
                    spec.FollowerCycle_ = spec.specEnum._q7;
                }
                spec.MessageReceiving_ = spec.specEnum._q1;
                if ((spec.Relay_) == (spec.specEnum._q1)) {
                    spec.Relay_ = spec.specEnum._q1;
                } else if ((spec.Relay_) == (spec.specEnum._q2)) {
                    spec.Relay_ = spec.specEnum._q3;
                }
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(12, false);
            if (this.doInfoPrintOutput) this.printOutput(12, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"receiveOB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 6 and event "receiveOG".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge6() {
        try {
            var guard;
            try {
                guard = ((((spec.FollowerCycle_) == (spec.specEnum._q1)) || ((spec.FollowerCycle_) == (spec.specEnum._q2))) || (((spec.FollowerCycle_) == (spec.specEnum._q3)) || ((spec.FollowerCycle_) == (spec.specEnum._q7)))) && (((spec.MessageReceiving_) == (spec.specEnum._q2)) && (((spec.Relay_) == (spec.specEnum._q1)) || ((spec.Relay_) == (spec.specEnum._q2))));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(13, true);
            if (this.doInfoEvent) this.infoEvent(13, true);

            try {
                if ((spec.FollowerCycle_) == (spec.specEnum._q1)) {
                    spec.FollowerCycle_ = spec.specEnum._q1;
                } else if ((spec.FollowerCycle_) == (spec.specEnum._q2)) {
                    spec.FollowerCycle_ = spec.specEnum._q4;
                } else if ((spec.FollowerCycle_) == (spec.specEnum._q3)) {
                    spec.FollowerCycle_ = spec.specEnum._q3;
                } else if ((spec.FollowerCycle_) == (spec.specEnum._q7)) {
                    spec.FollowerCycle_ = spec.specEnum._q7;
                }
                spec.MessageReceiving_ = spec.specEnum._q1;
                if ((spec.Relay_) == (spec.specEnum._q1)) {
                    spec.Relay_ = spec.specEnum._q1;
                } else if ((spec.Relay_) == (spec.specEnum._q2)) {
                    spec.Relay_ = spec.specEnum._q3;
                }
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(13, false);
            if (this.doInfoPrintOutput) this.printOutput(13, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"receiveOG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 7 and event "setBlue".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge7() {
        try {
            var guard;
            try {
                guard = ((spec.Configuration_) == (spec.specEnum._q1)) && (((spec.FollowerCycle_) == (spec.specEnum._q1)) && ((spec.NonFollowersMove_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(21, true);
            if (this.doInfoEvent) this.infoEvent(21, true);

            try {
                spec.Configuration_ = spec.specEnum._q4;
                spec.FollowerCycle_ = spec.specEnum._q3;
                spec.NonFollowersMove_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(21, false);
            if (this.doInfoPrintOutput) this.printOutput(21, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"setBlue\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 8 and event "setGreen".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge8() {
        try {
            var guard;
            try {
                guard = ((spec.Configuration_) == (spec.specEnum._q1)) && (((spec.FollowerCycle_) == (spec.specEnum._q1)) && ((spec.NonFollowersMove_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(22, true);
            if (this.doInfoEvent) this.infoEvent(22, true);

            try {
                spec.Configuration_ = spec.specEnum._q2;
                spec.FollowerCycle_ = spec.specEnum._q2;
                spec.NonFollowersMove_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(22, false);
            if (this.doInfoPrintOutput) this.printOutput(22, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"setGreen\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 9 and event "setLeader".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge9() {
        try {
            var guard;
            try {
                guard = ((spec.Configuration_) == (spec.specEnum._q1)) && (((spec.NonFollowersMove_) == (spec.specEnum._q1)) && ((spec.SendOffer_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(23, true);
            if (this.doInfoEvent) this.infoEvent(23, true);

            try {
                spec.Configuration_ = spec.specEnum._q3;
                spec.NonFollowersMove_ = spec.specEnum._q3;
                spec.SendOffer_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(23, false);
            if (this.doInfoPrintOutput) this.printOutput(23, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"setLeader\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 10 and event "timeout".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge10() {
        try {
            var guard;
            try {
                guard = ((spec.Timer_) == (spec.specEnum._q2)) && ((spec.Transmission_) == (spec.specEnum._q2));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(25, true);
            if (this.doInfoEvent) this.infoEvent(25, true);

            try {
                spec.Timer_ = spec.specEnum._q1;
                spec.Transmission_ = spec.specEnum._q1;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(25, false);
            if (this.doInfoPrintOutput) this.printOutput(25, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"timeout\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 11 and event "getMessage".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge11() {
        try {
            var guard;
            try {
                guard = ((spec.MessageReceiving_) == (spec.specEnum._q1)) && (((((spec.SendOffer_) == (spec.specEnum._q1)) || ((spec.SendOffer_) == (spec.specEnum._q2))) && (((spec.Relay_) != (spec.specEnum._q3)) && ((spec.FollowerCycle_) == (spec.specEnum._q1)))) || (((((spec.SendOffer_) == (spec.specEnum._q1)) || ((spec.SendOffer_) == (spec.specEnum._q2))) && (((spec.Relay_) != (spec.specEnum._q3)) && (((spec.FollowerCycle_) == (spec.specEnum._q3)) || ((spec.FollowerCycle_) == (spec.specEnum._q7))))) || ((((spec.SendOffer_) == (spec.specEnum._q1)) || ((spec.SendOffer_) == (spec.specEnum._q2))) && (((spec.Relay_) != (spec.specEnum._q3)) && ((spec.FollowerCycle_) == (spec.specEnum._q2))))));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(0, true);
            if (this.doInfoEvent) this.infoEvent(0, true);

            try {
                spec.MessageReceiving_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(0, false);
            if (this.doInfoPrintOutput) this.printOutput(0, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"getMessage\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 12 and event "ignoreOB".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge12() {
        try {
            var guard;
            try {
                guard = ((spec.Equilibrium_) == (spec.specEnum._q2)) && ((spec.SendOffer_) == (spec.specEnum._q4));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(1, true);
            if (this.doInfoEvent) this.infoEvent(1, true);

            try {
                spec.SendOffer_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(1, false);
            if (this.doInfoPrintOutput) this.printOutput(1, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"ignoreOB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 13 and event "ignoreOG".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge13() {
        try {
            var guard;
            try {
                guard = ((spec.Equilibrium_) == (spec.specEnum._q3)) && ((spec.SendOffer_) == (spec.specEnum._q3));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(2, true);
            if (this.doInfoEvent) this.infoEvent(2, true);

            try {
                spec.SendOffer_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(2, false);
            if (this.doInfoPrintOutput) this.printOutput(2, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"ignoreOG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 14 and event "join".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge14() {
        try {
            var guard;
            try {
                guard = ((((spec.Configuration_) == (spec.specEnum._q2)) || ((spec.Configuration_) == (spec.specEnum._q4))) && ((spec.FollowerCycle_) == (spec.specEnum._q6))) && (((spec.NonFollowersMove_) == (spec.specEnum._q2)) && ((spec.Relay_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(3, true);
            if (this.doInfoEvent) this.infoEvent(3, true);

            try {
                if ((spec.Configuration_) == (spec.specEnum._q2)) {
                    spec.Configuration_ = spec.specEnum._q5;
                } else if ((spec.Configuration_) == (spec.specEnum._q4)) {
                    spec.Configuration_ = spec.specEnum._q5;
                }
                spec.FollowerCycle_ = spec.specEnum._q7;
                spec.NonFollowersMove_ = spec.specEnum._q3;
                spec.Relay_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(3, false);
            if (this.doInfoPrintOutput) this.printOutput(3, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"join\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 15 and event "moveFW".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge15() {
        try {
            var guard;
            try {
                guard = ((spec.Movement_) == (spec.specEnum._q1)) && ((spec.NonFollowersMove_) == (spec.specEnum._q2));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(5, true);
            if (this.doInfoEvent) this.infoEvent(5, true);

            try {
                spec.Movement_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(5, false);
            if (this.doInfoPrintOutput) this.printOutput(5, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"moveFW\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 16 and event "moveStop".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge16() {
        try {
            var guard;
            try {
                guard = ((spec.Movement_) == (spec.specEnum._q2)) && ((spec.NonFollowersMove_) == (spec.specEnum._q3));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(6, true);
            if (this.doInfoEvent) this.infoEvent(6, true);

            try {
                spec.Movement_ = spec.specEnum._q1;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(6, false);
            if (this.doInfoPrintOutput) this.printOutput(6, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"moveStop\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 17 and event "msgStop".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge17() {
        try {
            var guard;
            try {
                guard = ((spec.MessageSending_) == (spec.specEnum._q2)) && ((spec.Transmission_) == (spec.specEnum._q1));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(7, true);
            if (this.doInfoEvent) this.infoEvent(7, true);

            try {
                spec.MessageSending_ = spec.specEnum._q1;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(7, false);
            if (this.doInfoPrintOutput) this.printOutput(7, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"msgStop\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 18 and event "sendAB".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge18() {
        try {
            var guard;
            try {
                guard = ((spec.FollowerCycle_) == (spec.specEnum._q5)) && (((spec.MessageSending_) == (spec.specEnum._q1)) && ((spec.Transmission_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(14, true);
            if (this.doInfoEvent) this.infoEvent(14, true);

            try {
                spec.FollowerCycle_ = spec.specEnum._q6;
                spec.MessageSending_ = spec.specEnum._q2;
                spec.Transmission_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(14, false);
            if (this.doInfoPrintOutput) this.printOutput(14, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendAB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 19 and event "sendAG".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge19() {
        try {
            var guard;
            try {
                guard = ((spec.FollowerCycle_) == (spec.specEnum._q4)) && (((spec.MessageSending_) == (spec.specEnum._q1)) && ((spec.Transmission_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(15, true);
            if (this.doInfoEvent) this.infoEvent(15, true);

            try {
                spec.FollowerCycle_ = spec.specEnum._q6;
                spec.MessageSending_ = spec.specEnum._q2;
                spec.Transmission_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(15, false);
            if (this.doInfoPrintOutput) this.printOutput(15, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendAG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 20 and event "sendBB".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge20() {
        try {
            var guard;
            try {
                guard = ((spec.FollowerCycle_) == (spec.specEnum._q3)) && (((spec.MessageSending_) == (spec.specEnum._q1)) && ((spec.Transmission_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(16, true);
            if (this.doInfoEvent) this.infoEvent(16, true);

            try {
                spec.MessageSending_ = spec.specEnum._q2;
                spec.Transmission_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(16, false);
            if (this.doInfoPrintOutput) this.printOutput(16, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendBB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 21 and event "sendBG".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge21() {
        try {
            var guard;
            try {
                guard = ((spec.FollowerCycle_) == (spec.specEnum._q2)) && (((spec.MessageSending_) == (spec.specEnum._q1)) && ((spec.Transmission_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(17, true);
            if (this.doInfoEvent) this.infoEvent(17, true);

            try {
                spec.MessageSending_ = spec.specEnum._q2;
                spec.Transmission_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(17, false);
            if (this.doInfoPrintOutput) this.printOutput(17, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendBG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 22 and event "sendE".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge22() {
        try {
            var guard;
            try {
                guard = (((spec.FollowerCycle_) == (spec.specEnum._q7)) && ((spec.MessageSending_) == (spec.specEnum._q1))) && (((spec.Relay_) == (spec.specEnum._q3)) && ((spec.Transmission_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(18, true);
            if (this.doInfoEvent) this.infoEvent(18, true);

            try {
                spec.MessageSending_ = spec.specEnum._q2;
                spec.Relay_ = spec.specEnum._q2;
                spec.Transmission_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(18, false);
            if (this.doInfoPrintOutput) this.printOutput(18, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendE\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 23 and event "sendOB".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge23() {
        try {
            var guard;
            try {
                guard = ((((spec.Equilibrium_) == (spec.specEnum._q1)) || ((spec.Equilibrium_) == (spec.specEnum._q3))) && ((spec.MessageSending_) == (spec.specEnum._q1))) && (((spec.SendOffer_) == (spec.specEnum._q4)) && ((spec.Transmission_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(19, true);
            if (this.doInfoEvent) this.infoEvent(19, true);

            try {
                if ((spec.Equilibrium_) == (spec.specEnum._q1)) {
                    spec.Equilibrium_ = spec.specEnum._q2;
                } else if ((spec.Equilibrium_) == (spec.specEnum._q3)) {
                    spec.Equilibrium_ = spec.specEnum._q1;
                }
                spec.MessageSending_ = spec.specEnum._q2;
                spec.SendOffer_ = spec.specEnum._q2;
                spec.Transmission_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(19, false);
            if (this.doInfoPrintOutput) this.printOutput(19, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendOB\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 24 and event "sendOG".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge24() {
        try {
            var guard;
            try {
                guard = ((((spec.Equilibrium_) == (spec.specEnum._q1)) || ((spec.Equilibrium_) == (spec.specEnum._q2))) && ((spec.MessageSending_) == (spec.specEnum._q1))) && (((spec.SendOffer_) == (spec.specEnum._q3)) && ((spec.Transmission_) == (spec.specEnum._q1)));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(20, true);
            if (this.doInfoEvent) this.infoEvent(20, true);

            try {
                if ((spec.Equilibrium_) == (spec.specEnum._q1)) {
                    spec.Equilibrium_ = spec.specEnum._q3;
                } else if ((spec.Equilibrium_) == (spec.specEnum._q2)) {
                    spec.Equilibrium_ = spec.specEnum._q1;
                }
                spec.MessageSending_ = spec.specEnum._q2;
                spec.SendOffer_ = spec.specEnum._q2;
                spec.Transmission_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(20, false);
            if (this.doInfoPrintOutput) this.printOutput(20, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"sendOG\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 25 and event "startTimer".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge25() {
        try {
            var guard;
            try {
                guard = ((spec.Transmission_) == (spec.specEnum._q2)) && ((spec.Timer_) == (spec.specEnum._q1));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(24, true);
            if (this.doInfoEvent) this.infoEvent(24, true);

            try {
                spec.Timer_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(24, false);
            if (this.doInfoPrintOutput) this.printOutput(24, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"startTimer\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 26 and event "turnCCW".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge26() {
        try {
            var guard;
            try {
                guard = ((spec.Movement_) == (spec.specEnum._q1)) && ((spec.NonFollowersMove_) == (spec.specEnum._q2));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(26, true);
            if (this.doInfoEvent) this.infoEvent(26, true);

            try {
                spec.Movement_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(26, false);
            if (this.doInfoPrintOutput) this.printOutput(26, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"turnCCW\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Execute code for edge with index 27 and event "turnCW".
     *
     * @return 'true' if the edge was executed, 'false' otherwise.
     * @throws {specException} In case of a runtime error caused by code
    *       generated from the CIF model.
     */
    execEdge27() {
        try {
            var guard;
            try {
                guard = ((spec.Movement_) == (spec.specEnum._q1)) && ((spec.NonFollowersMove_) == (spec.specEnum._q2));
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to evaluate guard.", e);
                }
                throw e;
            }

            if (!guard) {
                return false;
            }

            if (this.doInfoPrintOutput) this.printOutput(27, true);
            if (this.doInfoEvent) this.infoEvent(27, true);

            try {
                spec.Movement_ = spec.specEnum._q2;
            } catch (e) {
                if (e instanceof specException) {
                    e = new specException("Failed to execute update(s).", e);
                }
                throw e;
            }

            if (this.doInfoEvent) this.infoEvent(27, false);
            if (this.doInfoPrintOutput) this.printOutput(27, false);
            if (this.doStateOutput || this.doTransitionOutput) this.log('');
            return true;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to (try to) execute event \"turnCW\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Initializes the state.
     *
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    initState() {
        // Initialize constants, if not yet done so.
        if (!this.constantsInitialized) {
            this.constantsInitialized = true;

        }

        // Initialize SVG input.
        this.svgInQueue = [];
        this.svgInId = null;
        this.svgInEvent = -1;


        // CIF model state variables.
        try {
            spec.Configuration_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"Configuration\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.Equilibrium_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"Equilibrium\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.FollowerCycle_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"FollowerCycle\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.MessageReceiving_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"MessageReceiving\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.MessageSending_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"MessageSending\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.Movement_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"Movement\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.NonFollowersMove_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"NonFollowersMove\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.Relay_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"Relay\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.SendOffer_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"SendOffer\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.Timer_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"Timer\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
        try {
            spec.Transmission_ = spec.specEnum._q1;
        } catch (e) {
            if (e instanceof specException) {
                e = new specException("Failed to evaluate the initial value of variable \"Transmission\".", e);
                this.runtimeError(e);
            }
            throw e;
        }
    }

    /**
     * Initializes the user interface, either when loading the page
     * or when resetting the simulation.
     */
    initUI() {


        // Apply SVG copies and moves, if not done so before.
        if (!this.svgCopiesAndMovesApplied) {
            this.svgCopiesAndMovesApplied = true;

            // Apply SVG copy declarations.


            // Apply SVG move declarations.

        }

        // Prepare SVG output.


        // Prepare SVG input.

    }

    /**
     * Updates the user interface based on the latest state of
     * the model. Is called at the end of each cycle.
     *
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    updateUI() {
        // Apply CIF/SVG output mappings.

    }

    /**
     * Updates the values of the input variables. Other variables from the
     * state may not be accessed or modified.
     */
    updateInputs() {
        // Nothing is done here by default.
    }

    /** Logs a normal message. */
    log(message) {
        console.log(message);

    }

    /** Logs an warning message. */
    warning(message) {
        console.log(message);

    }

    /** Logs an error message. */
    error(message) {
        console.log(message);

    }

    /** Logs a runtime error of type specException. */
    runtimeError(e, isCause = false) {
        console.assert(e instanceof specException);
        if (isCause) {
            this.error("CAUSE: " + e.message);
        } else {
            this.error("ERROR: " + e.message);
        }
        if (e.cause) {
            this.runtimeError(e.cause, true);
        }
    }

    /**
     * Informs about the duration of a single execution.
     *
     * @param duration The duration of the execution, in milliseconds.
     * @param cycleTime The desired maximum duration of the execution, in
     *      milliseconds, or '-1' if not available.
     */
    infoExec(duration, cycleTime) {
        // Nothing is done here by default.
    }

    /**
     * Informs that an event will be or has been executed.
     *
     * @param idx The 0-based index of the event.
     * @param pre Whether the event will be executed ('true') or has
     *      been executed ('false').
     */
    infoEvent(idx, pre) {
        if (pre) {
            if (this.doTransitionOutput) spec.log(specUtils.fmt('Transition: event %s', spec.getEventName(idx)));
        } else {
            if (this.doStateOutput) spec.log('State: ' + spec.getStateText());
        }
    }

    /**
     * Informs that the code is about to be executed. For the
     * {@link #firstExec} the state has not yet been initialized, except for
     * {@link #time}.
     */
    preExec() {
        // Nothing is done here by default.
    }

    /** Informs that the code was just executed. */
    postExec() {
        this.updateUI();
    }

    /**
     * Returns the name of an event.
     *
     * @param idx The 0-based index of the event.
     * @return The name of the event.
     */
    getEventName(idx) {
        return this.EVENT_NAMES[idx];
    }

    /**
     * Returns a single-line textual representation of the model state.
     *
     * @return The single-line textual representation of the model state.
     */
    getStateText() {
        var state = specUtils.fmt('time=%s', spec.time);
        state += specUtils.fmt(', Configuration=%s', specUtils.valueToStr(spec.Configuration_));
        state += specUtils.fmt(', Equilibrium=%s', specUtils.valueToStr(spec.Equilibrium_));
        state += specUtils.fmt(', FollowerCycle=%s', specUtils.valueToStr(spec.FollowerCycle_));
        state += specUtils.fmt(', MessageReceiving=%s', specUtils.valueToStr(spec.MessageReceiving_));
        state += specUtils.fmt(', MessageSending=%s', specUtils.valueToStr(spec.MessageSending_));
        state += specUtils.fmt(', Movement=%s', specUtils.valueToStr(spec.Movement_));
        state += specUtils.fmt(', NonFollowersMove=%s', specUtils.valueToStr(spec.NonFollowersMove_));
        state += specUtils.fmt(', Relay=%s', specUtils.valueToStr(spec.Relay_));
        state += specUtils.fmt(', SendOffer=%s', specUtils.valueToStr(spec.SendOffer_));
        state += specUtils.fmt(', Timer=%s', specUtils.valueToStr(spec.Timer_));
        state += specUtils.fmt(', Transmission=%s', specUtils.valueToStr(spec.Transmission_));
        return state;
    }





    /**
     * Print output for all relevant print declarations.
     *
     * @param idx The 0-based event index of the transition, or '-2' for
     *      time transitions, or '-3' for the 'initial' transition.
     * @param pre Whether to print output for the pre/source state of the
     *      transition ('true') or for the post/target state of the
     *      transition ('false').
     * @throws {specException} In case of a runtime error caused by code
     *      generated from the CIF model.
     */
    printOutput(idx, pre) {
        // No print declarations.
    }

    /**
     * Informs that new print output is available.
     *
     * @param text The text being printed.
     * @param target The file or special target to which text is to be printed.
     *      If printed to a file, an absolute or relative local file system
     *      path is given. Paths may contain both '/' and '\\'
     *      as file separators. Use {@link specUtils#normalizePrintTarget}
     *      to normalize the path to use '/' file separators. There are two
     *      special targets: ':stdout' to print to the standard output stream,
     *      and ':stderr' to print to the standard error stream.
     */
    infoPrintOutput(text, target) {
        if (target == ':stdout') {
            spec.log(text);
        } else if (target == ':stderr') {
            spec.error(text);
        } else {
            var path = specUtils.normalizePrintTarget(target);
            spec.infoPrintOutput(path + ': ' + text, ':stdout');
        }
    }
}

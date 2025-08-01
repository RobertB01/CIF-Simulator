class Automaton {
    constructor(name) {
        this.name = name;
        this.events = [];
        this.locations = [];
    }

    addEvent(event) {
        this.events.push(event);
    }

    addLocation(location) {
        this.locations.push(location);
    }

    getLocationByName(name) {
        return this.locations.find(location => location.name === name);
    }
}

class Event {
    constructor(name) {
        this.name = name;
    }
}

class Location {
    constructor(name, isInitial = false, isMarked = false) {
        this.name = name;
        this.isInitial = isInitial;
        this.isMarked = isMarked;
        this.edges = [];
    }

    addEdge(edge) {
        this.edges.push(edge);
    }
}

class Edge {
    constructor(event, guard = null, action = null, targetLocation = null) {
        this.event = event;       
        this.guard = guard;       
        this.action = action;     
        this.targetLocation = targetLocation; 
    }
}

const automaton = new Automaton("WashingMachine");
const insertCoin = new Event("insertCoin");
const returnCoin = new Event("returnCoin");

const ready = new Location("ready", true, true);
const closedDoors = new Location("closedDoors");

automaton.addEvent(insertCoin);
automaton.addEvent(returnCoin);
automaton.addLocation(ready);
automaton.addLocation(closedDoors);

const edge1 = new Edge(insertCoin, null, "coins := coins + 1", closedDoors);
ready.addEdge(edge1);


console.log(automaton);

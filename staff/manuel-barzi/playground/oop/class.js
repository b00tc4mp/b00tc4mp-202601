class Vehicle {
    constructor(name) {
        this.name = name
        this.moving = false
    }

    setMoving(moving) {
        this.moving = moving
    }
}

class MotorVehicle extends Vehicle {
    constructor(name) {
        super(name)
    }
}

var bmw = new MotorVehicle('BMW')

console.log(bmw)
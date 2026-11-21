function Vehicle(name) {
    this.name = name
    this.moving = false
}

//Vehicle.prototype = Object.create(Object.prototype)
//Vehicle.prototype.constructor = Vehicle

Vehicle.prototype.setMoving = function(moving) {
    this.moving = moving
}

function MotorVehicle(name) {
    Vehicle.call(this, name) // super
}

MotorVehicle.prototype = Object.create(Vehicle.prototype)
MotorVehicle.prototype.constructor = MotorVehicle


var bmw = new MotorVehicle('BMW')

console.log(bmw)
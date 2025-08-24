class ToyotaCar {
    constructor(brand,mileage){
        console.log("creating new object");
        this.brand = brand;
        this.mileage=mileage;
    }
    start() {
        console.log("start");
    }
    stop(){
        console.log("stop");
    }
}

let fortuner = new ToyotaCar("fortuner",10);
console.log(fortuner.mileage);
fortuner.stop()
// let lexus = new ToyotaCar();
// console.log(lexus);

// console.log(fortuner.brand)

// // class parent {
// //     hello(){
// //         console.log("hello");
// //     }
// // }

// // class Child extends parent{};
// // let obj = new Child();

// class Person {
//     eat(){
//         console.log("eat");
//     }
//     sleep(){
//         console.log("sleep");
//     }
// }

// class Engineer extends Person {
//     work(){
//         console.log("solve problems,build, build,build");
//     }
// }

// class Doctor extends Person {
//     work(){
//         console.log("cure");
//     }
// }

// let shradhaObj = new Engineer;

class preson {
    constructor(branch){
        console.log("parent enter");
        this.species = "homo sapiens";
        this.branch
    }
    eat(){
        console.log("eat");
    }
}

class Engineer extends preson{
    constructor(branch){
        console.log("child enter");
        super(branch); // to invoke parent class constructor
        this.branch = branch;
        console.log("child exit");
    }
    work(){
        super.eat();
        console.log("solve problems")
    }
}

let engObj = new Engineer("chemical engg");
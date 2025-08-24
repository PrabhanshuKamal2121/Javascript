let Data = "secret data";

class college {
    constructor(name,email){
        this.name = name;
        this.email = email;
    }
    viewData(){
        console.log("data= ",Data);
    }
}


class Admin extends college{
    constructor(name,email){
        super(name,email);
    }
    editdata(){
        Data = "some value";
    }
}
let student1 = new college("namehai", "emailhai");
let admin1 = new Admin("admin","admin@com");
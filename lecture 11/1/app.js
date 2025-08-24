// const student = {
//     fullName:"prabhanshu kamal",
//     marks:90.4,
//     printmarks: function () {
//         console.log("marks = ",this.marks); // this means student here, so student.marks==this.marks
//     }
// };

const employee = {
    calcTax() {
        console.log("tax rate is 10%");
    }
};

const karanarjun = {
    salary:50000,
    calcTax() {
        console.log("tax rate is 20%");
    } // yha par object wale priority meh honge than prototype wale
};

karanarjun.__proto__ = employee;

//proto basically means that if employee have a calctax value and karanarjun doennot have calctax then 
// we can do karanarjun.__proto__ = employee; to give karanarjun calctax() property
//now we can do karanarjun.calctax()
// if karanarjun have calctax then it will have priorty
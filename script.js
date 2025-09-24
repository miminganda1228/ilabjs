// 1. Function Declaration es5
function print1(string) {
    console.log(string);
}
print1("I love JavaScript!!!");

// 2.Function Expression  es5
const print2 = function(string) {
    console.log(string);
};
print2("I love JavaScript!!!");

//3. Arrow Function es6
const print3 = (string) => {
    console.log(string);
};
print3("I love JavaScript!!!");

//4. Prototype es5
function Print4(string) {
    this.string = string;
}
Print4.prototype.show = function() {
    console.log(this.string);
}
var obj = new Print4("I love JavaScript!!!");
obj.show(); 

//5. Class es6
class PrinterES6 {
  print(string) {
    console.log(string);
  }
}
let printer5 = new PrinterES6();
printer5.print("I love Javascript!!!");

//6. Static Method in ES6 Class
class Print6 {
  static print(string) {
    console.log(string);
  }
}
Print6.print("I love Javascript!!!");

//7. Callback Function
function print7(callback) {
    const string = "I love JavaScript!!!";
    callback(string);
}
print7(function(string) {
    console.log(string);
});

//8. Object Literal Method Shorthand (ES6)
const printer8 = {
  print(string) {
    console.log(string);
  }
};
printer8.print("I love JavaScript!!!");


//9. (IIFE - ES5)
(function(string) {
  console.log(string);
})("I love JavaScript!!!");
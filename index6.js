//logical operators
//and

console.log(true&&true);
console.log(true&&false);
console.log(false&&false);

//or
console.log(true||true);
console.log(true||false);
console.log(false||false);

//not
console.log(!true);
console.log(!false);


let age=20;
let gender="male";

//and
let result=age>18 && gender=="female";
console.log(result);

//or
let result1=age>18 || gender=="female";
console.log(result1);

//not
let result2=!age>18;
console.log(result2);

//ternary operator

let mark=30;
let  check=mark>35 ? "pass":"fail";
console.log(check);


//bitwise operator
//0-00000000
//1-00000001    
//2-00000010
//3-00000011
//4-00000100    
//5-00000101
//6-00000110
//7-00000111
//8-00001000
//9-00001001
//10-00001010
//11-00001011
//12-00001100
//13-00001101
//14-00001110
//15-00001111

console.log(1&2); //0
console.log(1 | 2);//3


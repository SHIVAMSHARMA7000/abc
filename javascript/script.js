// const student = {
//     age : 24,
//     name : "shivam",
//     cgpa : 9.4,
    
// };
// let mode = "dark";
// let color;
// if(mode==="dark"){
//     color = "black";
// }else{
//     color = "white";
// }

// let num = 7;
// if(num%2===0){
//     console.log("even");
// }
// else{
//     console.log("odd");
// }
// let no = prompt("enter the no : ");
// if(no%5===0){
//     console.log("divisble by 5");
// }
// else{
//     console.log("not divisiblr by 5");
// }
// 
// let mod = 25;
// let n;

// do {
//   n = parseInt(prompt("Enter the number: "));
//    if(n!==mod){
//     alert("you enter wrong no try again");
//    }
// } while (n !== mod);

// alert("You entered the correct number!");
// let a = [97,94,93,92,78];
// let sum = 0;
// let average;
// for(let i = 0;i<a.length;i++){
//   sum += a[i];
//   average = sum/a.length;
  
// }
// document.writeln(average)
// let a = [250,643,300,900,50];
// for(let i = 0;i<a.length;i++){
//   a[i] = a[i]-(0.1*a[i]);
// }
// document.writeln(`the chnage in array = ${a}`)
// let a = [2,4,6,8];
// a.push(10,12,14,16,18,20);
// document.write(a);
// let a = [2,4,6,8];
// let b = a.pop();
// document.write(b);
// let a = [2,4,6,8];
// let b = a.toString();
// document.write(b);
// let a = ["bloomberg","microsoft","uber","google","ibm","netflix"];
// a.shift();
// document.write(a)
// let a = ["bloomberg","microsoft","uber","google","ibm","netflix"];
// a.push("amazon");
// document.writeln(a)
// let a = ["bloomberg","microsoft","uber","google","ibm","netflix"];
// a.splice(2,1,"ola");
// document.write(a)

// function addition(a,b){
//   let total = a+b;
//   document.write(total);
// }
// addition(5,4);

// const a = (a,b)=>{
//   document.writeln(a+b);

// }
// a(3,4);

// let a = [1,2,3,4,5];
// a.forEach(element => {
//   document.writeln(element*element);
  
// });

// let a = [2,3,4,5,6];
//  let newarr = a.map((val)=>{
//   return val*val*val;
// })
// document.writeln(newarr);

// let a  = [2,3,4,5,6,7,8];
// let newary = a.filter((val)=>{
//   return val%2==0;
// })
// document.writeln(newary);
// let a = [2,3,4,5,6,7];
// let b = a.reduce((c,d)=>{
//   return c+d;
// })
// document.writeln(b);

// const student = {
//   name : 'shivam',
//   age : 24,
//   print (){
//     console.log("hello world");
//   }
// }

// const shivam = {
//     name : "radhe"
// }

// shivam.__proto__ = student;
// shivam.print();

// function ek(){
//   let ab = document.getElementById("ab").value;
//   let result = document.getElementById("result");
//   result.innerHTML=eval(ab);
// }
  
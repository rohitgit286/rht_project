////================[1]declare and initialize a variavle========================================================
////let a ; //use when you want to assign value again
///// constb=2; // use when youu wamt to be a variable constant

// let a;  ////declare
// a=10; ////initilize
// console.log(a);////output:5

// const b = 5;
// a=10;
// console.log(a);//output:5

/////============[2]========= For loop

// for(let i=1;i<=5;i++){
//     console.log("For loop Number:",i);

// }

/////===========[3]============== WHILE LOOP =========

// let i=1
// while(i<=5){
//     console.log("While Looop hello:",i);
//     i++;
// }

/////===========[4]============== DO WHILE LOOP =========

// let j=6;
// do{
//     console.log("Do While Count:",j);
//     j++;
// }while(j<=5);

//////=======[5]== If Statement =============

// let age = 18;
// if (age>=18){
//     console.log("You are adult")
// }
// ////output:= you are adult


/////[6]=== IF ELSE ========

// let age2=16;
// if (age2>=18){
// console.log("you are adult")
// }else{
//     console.log("you are not adult")
// }


// let marks=75;
// if (marks>=90){
//     console.log("Grade A")

// }else if (marks>=60){
//     console.log("grade B")
// }else{
//     console.log("Grade C")
// }


/////for checking all condition
// let marks=105;
// if (marks>=90){
//     console.log("Grade A")

// }if (marks>=60){
//     console.log("grade B")
// }if(marks>=40){
//     console.log("Grade C")
// }



//////=================[7]======= For of Loop===
// let colors=["red","green","blue"];
// for(let a of colors){  
//     console.log("Its color is :", a)
// }
////output -->> green blue red

//  let colors=["red","green","blue"];
 
// console.log(colors[1]);



// let colors=["red","green","blue"];
// for(let a of colors){  
//     if (a==colors[1]){
//      console.log("Its color is :", a)}
//  }


////[8]=== for- in loop( used to find key)====

// let student=[
//     {name:"raj",
//     age:21,
//     grade:"A"},

// {name:"rajamit",
//     age:25,
//     grade:"C"}

// ];
// console.log(student[1]["name"]);///for individuals dATA
// // for (let key in student){
//     console.log(key+":", student [key])
// }

//////=============================================================================================

////basic programming//==sorting algorithm

///=======================================================================================

// let arr=[5,3,8,4,2]
// for(let i=0; i<arr.length-1;i++){

//     for(let j=i+1;j<arr.length;j++){

//         if (arr[i]>arr[j]){

//             ////swap values
//             let temp = arr[i];
//             arr[i]=arr[j];
//             arr[j]=temp;
//         }
//     }
// }
// console.log(arr);





let arr=[7,3,5,8,4];

for(let i=0;i<arr.length-1;i++){
    for(let j=i+1;j<arr.length;j++){

        //swap
       if (arr[i]>arr[j]){

       let temp=arr[i];
       arr[i]=arr[j];
       arr[j]=temp;
       }

    }
}
console.log(arr);
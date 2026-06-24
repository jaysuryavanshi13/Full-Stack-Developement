                    // For Loops
// for (let i = 1 ; i <= 5; i++){     
//     console.log(i);             //forward loop
// }

// for (let i = 5 ; i >= 1; i--){ 
//     console.log(i);                 //backward loop
// }


                    // infinite loops
// for (let i=1;i>=0;i++){
// }

// for (let i=1; i <= 5; i--){
// }

// for(let i=1; ; i++){
// }


                    //Nested for loop
// for (let i = 1; i <= 3; i++) {
//     for (let j = 1; j <= 3; j++) {
//         console.log( j);
//     }
// }


                    //while loop
// let i = 1;
// while (i <= 5) {
//     console.log(i);
//     i++;
// }


            // break keyword
// for (let i = 1; i <= 5; i++) {
//     if (i === 3) {
//         break;  //it will stop the loop when i is equal to 3
//     }


              //Loops with Arrays
        //for loop
// let fruits = ["mango","apple", "banana","litchi", "orange"];
// for (let i = 0; i < fruits.length; i++) {
//     console.log(i,fruits[i]);   //forward loop
// }

// for (let i = fruits.length - 1; i >= 0; i--) {
//     console.log(i,fruits[i]);   //backward loop
// }


                 //Nested for loop with  Nested arrays
// let heroes = [ ["ironman", "spiderman", "thor"],
//     ["superman", "wonder woman", "flash"]]

// for (let i = 0; i < heroes.length; i++) {
//         console.log(` list # ${i}`);
//     for (let j = 0; j < heroes[i].length; j++) {
//         console.log(heroes[i][j]);
//     }
// }


                    //for-of loop
// let fruits = ["mango","apple", "banana","litchi", "orange"];
// for (let fruit of fruits) {
//     console.log(fruit);
// }

// for (let char of "hello") {
//     console.log(char);
// }


                    // Nested for-of loop
// let heroes = [ ["ironman", "spiderman", "thor"],
//     ["superman", "wonder woman", "flash"]]

// for (list of heroes) {
//    for (hero of list) {
//     console.log(hero);
//    }
// }
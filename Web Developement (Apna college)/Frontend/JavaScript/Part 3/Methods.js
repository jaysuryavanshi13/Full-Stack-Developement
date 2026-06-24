             // string methods 
                      // Trim
// let msg='   Hello World!   ';
// console.log(msg.trim());
// console.log(msg);

// let password = prompt("Enter your password:");
// let newpassword = password.trim();
//   console.log (newpassword);


            // uppercase & lowercase
// let msg = "Hello World!";
// console.log(msg.toUpperCase());
// console.log(msg.toLowerCase());



                    //Method Chaining
// let msg = "   Hello World!   ";
// let newmsg = msg.trim().toUpperCase();
// console.log(newmsg);


         //argument methods:- 1. indexof
// let str="IloveCoding";
// console.log(str.indexOf("love"));
// console.log(str.indexOf("o"));
// console.log(str.indexOf("j"));
// console.log(str.indexOf("Love")); 

                // 2. slice
// let str="IloveCoding";
// console.log(str.slice(1,5)); //str.slice(startindex,endindex)
// console.log(str.slice(5));
// console.log(str.slice(-6,-2));  //str.slice(length-6,length-2)


            // 3. replace
// let str="IloveCoding";
// console.log(str.replace("love","do"));
// console.log(str.replace("o","a")); 


            // 4. repeat
// let str="Hello";
// console.log(str.repeat(3)); //str.repeat(count)


                // Array Methods
        // 1. indexof
// let primaryColors = ["red","yellow","blue"];
// console.log(primaryColors.indexOf("yellow"));
// console.log(primaryColors.indexOf("green"));
// console.log(primaryColors.indexOf("Yellow"));

             // 2.includes
// let primaryColors = ["red","yellow","blue"];
// console.log(primaryColors.includes("yellow"));
// console.log(primaryColors.includes("green"));


             // 3. concat
// let arr1 = [1,2,3];
// let arr2 = [4,5,6];
// let newarr = arr1.concat(arr2);
// console.log(newarr);

             // 4. reverse
// let arr = [1,2,3,4,5];
// console.log(arr.reverse());

             // 5. slice
// let colors = ["red","yellow","blue","green","orange","pink","white"];
// console.log(colors.slice());
// console.log(colors.slice(2));
// console.log(colors.slice(2,5));
// console.log(colors.slice(-4));

             //splice
// let colors = ["red","yellow","blue","green","orange","pink","white"];
// console.log(colors.splice(4));
// console.log(colors.splice(0,1));
// console.log(colors.splice(0,1,"black","gray"));

             //sort
// let days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
// console.log(days.sort());

// let numbers = [5,2,9,1,5,6];
// console.log(numbers.sort()); //sorts as strings

            

            //push
// let arr = [1,2,3];
// arr.push(4);
// console.log(arr);
            
            
             //pop
// let arr = [1,2,3];
// arr.pop();
// console.log(arr);
            
            
             //unshift
// let arr = [1,2,3];
// arr.unshift(0);
// console.log(arr);
            
            
             //shift
// let arr = [1,2,3];
// arr.shift();
// console.log(arr);       

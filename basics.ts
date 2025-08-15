// let username : string = "eswar";

// let hasLoggedIn : boolean= true;

// let myRegex : RegExp = /foo/;

// console.log(myRegex);


// const names : string[] = ["s" , "879" , "iouh"];
// // or
// const myNames : Array<string> = ["" , "" , ""];


let username : string  = "eswar" ; // string 
let age : number = 90;
let isGood : boolean = true;

let anime : string[] = ["naruto" , "one piece" , "Bleach"];
// or
let anime2 : Array<string> = ["steins gate" , "attack on titan" , "jjk" ];

let regex : RegExp =  /goo/;

let arr : string[]= "eswar".split(" ");
// console.log(arr);
 
// object types 


type User = {
      name : string,
      emmId : string
}


let user : User = {
    name:"ds",
    emmId : "s",
}

let hashmap :Record<number , number[]> ={
      10  : [820 , 9-3]
}
 
hashmap[20] = [90]

// delete hashmap[20]

console.log(hashmap);

import addNumber from "./funtions";

console.log(addNumber(9 , 8));

import { restparams } from "./funtions";

restparams("arg1" , "arg2" , "arg3");

 import { fetchData } from "./funtions";
 import { getDataFromApi } from "./funtions";

( async ()=> {
let res =  await fetchData("url");
console.log(res);
let data = await getDataFromApi("https://api.com");
console.log(data); 
 })()
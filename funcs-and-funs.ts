

// passing functions to functions

export function printToFile(strData : string,  callback:(arg:string)=>void) {   
    console.log(strData);
    callback(strData);
}

export function arrayMutate(arr : number[] , mutfn :(arg:number)=>number) : number[]{
    return arr.map(mutfn);
}


console.log(arrayMutate([1,2,3] , (num)=>num*10));
console.log(arrayMutate([10,20,30] , (num) => num/10) );



// function types 
  
type MutationFunctionsObjectType ={
     addSpecialMoves : (arg:string) => string 
}

const arr = ["ichigo" , "luffy" , "naruto" , "GOKU"];

function mutmcs (mcArr : string[] , mfns : MutationFunctionsObjectType ) : string[]{
 return mcArr.map(mfns.addSpecialMoves);
}

const Big3 : MutationFunctionsObjectType = {
      addSpecialMoves : (arg) =>{
          if(arg==="ichigo") return arg+ " :  Bankai"
          else if(arg==="luffy") return arg + " : gear 5th"
          else if(arg==="naruto")  return arg + " : baryon mode"
          else if(arg === "GOKU" ) return arg+" : MUI"
          return ""
       }
}


// console.log(mutmcs(arr , Big3));


// return functions  

// lets start by creating classic JS Closure

// function createAdditionFunction(baseValue : number) : [number , ()=> number]{
//     let value = baseValue

//     const adde = () => {
//        value = value+1
//        return value
//     }
//     return [ baseValue, adde ]
// }


// let [baseValue , adde] = createAdditionFunction(7);

// console.log(adde());






export function useState(baseValue:number) : [number , ()=>number]{

    let value = baseValue

     return [value , () : number=>{
        value = value +1
        return value
     }]



}


const [value , setValue] = useState(9);

console.log(value);

console.log(setValue());
console.log(setValue());
console.log(setValue());

console.log(value);


function addNumbers(a : number | string , b : number) : number | string{
     if(typeof(a) == "string"){
        return a;
     }
     return a+b;
}

export default addNumbers;

export function restparams(arg1 : string , ...rest: string[]) : void{
    console.log(rest);
}


// promise functions 

export const fetchData = (url : string) : Promise<string> => new Promise((res,rej) => res("good"));

interface DataType  {
       name : string[],
}

const data :  DataType= {
   name : ["ichigo" , "luffy" , "naruto" , "GOKU"]
} 

export const getDataFromApi = (url : string) : Promise<DataType>=> {
   
    return new Promise((resolve , reject)=> {
           setTimeout(()=>{
               resolve(data);
           } , 3000);
    })
}



// advanced functions


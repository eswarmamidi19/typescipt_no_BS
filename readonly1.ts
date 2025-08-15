interface Dog{
     name : string,
     breed : string
};


type ReadOnlyDog = Readonly<Dog>;
function makeDog(name:string , breed:string ) : ReadOnlyDog {
       return {
          name ,
          breed
       }
}


const dog1 = makeDog("bob" , "lab");


console.log(dog1);
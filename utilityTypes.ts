interface MyUser{
      name : string,
      id: string,
      email ?: string 
}

// optional MyUserType
type MyUserOptionals =  Partial<MyUser>;

// required MyUser 
type MyUserRequired = Required<MyUser>;


// merge myUser MyObject with MyUserOptionals

function userWithOptionalsWithNewObject(user:MyUser , optData:MyUserOptionals) : MyUser{
         return {
             ...user,
             ...optData
         }
}


console.log(userWithOptionalsWithNewObject({name : "jjk" ,  id:"6969" , email : "ddfd" } , {name : "jjks2"}));


// pick utility Type

type justEmailAndName = Pick<MyUser , "email" | "name">;

function MapById(users : MyUser[]) : Record<string , Omit<MyUser , "name">> {

    let myAns : Record<string , Omit<MyUser , "name">> = {
            
    }

    users.forEach((user)=>{
        const {name , ...other} = user
        myAns[name] = other;   
        return;
    })

   
    return myAns;
}



console.log(MapById([{
    name :  "user1",
    email: "e1",
    id:"u90" 
}, 
{
    name :  "user2",
    email: "e2",
    id:"u91" 
} ,
{
    name :  "user3",
    email: "e3",
    id:"u92" 
}]))
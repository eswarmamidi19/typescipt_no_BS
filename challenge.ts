import houses from "./houses";

interface House{
 name : string,
 planets : string | string[]
}

interface HouseWithId{
    name:string,
    planets : string | string[],
    id: number
}

type Filter = (house : House) => boolean


function findHouses(houses : string) :HouseWithId[];
function findHouses(houses:string , filter : Filter):HouseWithId[];
function findHouses(houses : House[]):HouseWithId[];
function findHouses(houses : House[] , filter:Filter):HouseWithId[]

function findHouses(houses : unknown , filter?: Filter ){
       
         if(typeof houses == "string"){
              if(filter){
                  return (JSON.parse(houses as string) as House[]).filter((filter as Filter)).map((house , id : number) =>{
                      return  {
                         ...house,
                          id
                      }
                  })
              }
              return ((JSON.parse(houses as string)) as House[]).map((house:House , id:number) => {
                  return {
                    ...house ,
                    id
                  }
              })
         }

         else {
             if(filter){
                 return (houses as House[]).filter(filter as Filter).map((house:House , id:number)=>{
                     return {
                        ...house,
                        id
                     }
                 })
             }
             return (houses as House[]).map((house) => (house:House , id:number)=>{
                return {
                   ...house,
                   id
                }
            })
         }

}


console.log(findHouses(JSON.stringify(houses), ({ name }) => name === 'Atreides'));
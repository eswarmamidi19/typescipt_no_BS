
import houses from "./houses"

interface House {
      name : string,
      planets : string | string[]
}

interface HouseWithId extends House{
      id: number
}


type FilterType = (house:House) => boolean


function findHouses(houses : string) : HouseWithId[] ;
function findHouses(houses:string , filter:FilterType ): HouseWithId[];
function findHouses(houses: House[]) : HouseWithId[];
function findHouses(houses:House[] , filter:FilterType):HouseWithId[];

function findHouses(houses : unknown , filter?:FilterType){
       
     if(typeof houses ==="string"){
          if(filter){
               return (JSON.parse(houses as string) as House[]).filter(filter as FilterType).map((house:House , id:number)=> {
                return {
                   ...house,
                   id
                }
              })
         }
          return (JSON.parse(houses as string) as House[]).map((house:House ,id:number)=>{
                   return {
                       ...house,
                       id
                   }
          })
     }
     else {
             if(filter){
                
                return (houses as House[]).filter(filter as FilterType).map((house:House, id : number) => {
                    return {
                        ...house,
                        id
                    }

                   })
             }
            return (houses as House[]).map((house:House , id:number)=>{
                  return {
                      ...house,
                      id
                  }
            })       
     }
}


console.log(findHouses(houses , (house)=>house.name==="Harkonnen"))
console.log(findHouses(houses , (house)=>house.name!=="Salusa Secundus"))
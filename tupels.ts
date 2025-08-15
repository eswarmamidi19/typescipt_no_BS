type ThreeDimesionalCoOrdinate = [x:number , y:number , z:number];


function findDistance(
    p1:ThreeDimesionalCoOrdinate,
    p2:ThreeDimesionalCoOrdinate
):number{

 return Math.sqrt(Math.pow(p2[0] - p1[0], 2 ) + Math.pow(p2[1] - p1[1] ,  2) + Math.pow(p2[2] - p1[2] ,2));
}


console.log(findDistance([1,0,1] , [0,1,1]));
 


// simple usestate hook

// function useState(initialvalue : string) :[()=>string , (v:string)=>void]{
//             let str : string = initialvalue;
//             return[
//                 ()=>str,
//                 (v:string)=>{
//                     str = v;
//                     return;
//                 }
//             ]
// } 

// const [getCurr ,setCurr] = useState("hello");

// console.log(getCurr());

// setCurr("hi")

// console.log(getCurr());

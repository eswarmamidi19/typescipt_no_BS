// implement a simple usestate  and apply the generics
// function useState<T>(initialValue : T) : [()=>T , (val:T)=>void] {
//     let value : T = initialValue;
//     return [
//         ()=>value,
//         (val:T)=>{
//               value = val;
//               return;
//         }
//     ]
// }
//  type Person = {
//       name : string,
//       id : number
//  }
// const [currPerson,setCurrPerson] = useState<Person>({name : "eswar" , id:9});
// console.log(currPerson());
// setCurrPerson({name:"luffy" , id:6969});
// console.log(currPerson());
function useState(initialValue) {
    return [function () { return initialValue; }, function (nv) { initialValue = nv; }
    ];
}
var _a = useState("eswar"), getValue = _a[0], setValue = _a[1];
console.log(getValue());
console.log(setValue("damareswar"));
console.log(getValue());

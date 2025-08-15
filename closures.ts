// a block of code in presence of other lexical scope


function newCounter() : (v:number)=> number{
     
    let count = 0;

    return (_v:number) => {
     console.log({
        oldcount:count,
        newcount:count+_v
     });    
    count+=_v;
    return count; 
}

}


const counter1 = newCounter();
const counter2 = newCounter();

console.log(counter1(1));
console.log(counter1(2));
console.log(counter1(3));


// counter1 != counter2;


function useState(initailValue:string):[()=>string,(v:string)=>void] {
    
    let value = initailValue;
    
    return [
            ()=>value,
            (val) => {value=val} 
          ]
}

const [val ,setVal] = useState("hi");

console.log(val());
setVal("hei")
console.log(val());






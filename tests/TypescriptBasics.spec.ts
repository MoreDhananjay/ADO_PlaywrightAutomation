//Map() - transform every item in an array and creates a new array of the same length

const prices:number[]=[10,20,30,40]
const newPrices:number[]=prices.map(num=>num*10)
console.log(newPrices)

//filter() - returns only matching element, returns a new array with 0 or more elements
let values:number[]=[1,2,3,4,5];
const newValues:number[]=values.filter(value=>value>3);
console.log(newValues)

//find - get the first item matching the condition
values=[11,22,33,44,55];
const findValue =values.find(value=>value>22)
console.log("Value find using Find function:",findValue)

//forEach() - runs synchronous operation on every item in an array, doesn't return anything, used for logging values
values=[111,222,333,444]
values.forEach(value=>console.log(value*2));

//reduce() - combining all values into single value
values=[10,20,30];
const sum=values.reduce((total,value)=>total+value,0)
console.log(sum)

//remove duplicate items from array
const numArray:number[]=[1,2,3,4,3,4];
const newNumArray:number[] =[...new Set(numArray)];
console.log(newNumArray)

function isSortedAscending(numbers:number[]):boolean{

    for(let i=0;i<numbers.length-1;i++){
        if(numbers[i]>numbers[i+1]){
            return false;
        }
    }

    return true;
}

console.log(isSortedAscending([1,2,3,4]))
console.log(isSortedAscending([4,2,1,3]))


let arr = [10,20,30,33,45,60,100];
console.log("let arr = [10,20,30,33,45,60,100]")

//Q no: -1  Find the maximum number in the array
// In this question i will solve it using Named function

console.log("Q no: -1  Find the maximum number in the array")
function findMax(num){
    let maxNum = num[0]; // let suppose in this array 0 th element is maxmimum 

    for(let i = 0; i<num.length; i++){
        if(num[i] > maxNum){ // here we check if array s element is greater than our supposed element
            maxNum = num[i] // Then overwrite the element to maxNum varibale.
        }
    }
    return maxNum;
}
const result = findMax(arr);
console.log(result);


//Q no: -2  Calculate the sum of all elements in the array
// In this question i will solve it using anonymous function

console.log("Q no: -2  Calculate the sum of all elements in the array")
const sumOfElements = function (num){
    let sum = 0;
    for(let i=0; i<num.length; i++){
        sum += num[i] // Its mean sum = sum + num[i]
    }
    return sum;
}
const result2 = sumOfElements(arr);
console.log(result2)


//Q no: -3  Count the number of Odd numbers in the array
// In this question i will solve it using arrow function

console.log("Q no: -3  Count the number of Odd numbers in the array")
const findOdd = (num)=>{
    let count = 0;
    for(let i = 0; i<num.length; i++){
        if(num[i] % 2 != 0){ // if any element is have remainder then increase the count 
            count++ // means count + 1
        }
    }
    return count;
}
const result3 = findOdd(arr);
console.log(result3)
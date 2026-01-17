function capitalizeWords(str) {
    let x=str.split(" ")
   z =x.map(y=>y[0].toUpperCase()+ y.slice(1))
   return z.join(" ")



    }
   
    

console.log(capitalizeWords("nesma hassan"));

///////////////////////////////
function mergeSortedArrays(arr1, arr2) {
    const mergedarry = [];
    let i=0, j=0;
    while (i<arr1.length && j<arr2.length){
        if (arr1[i]<arr2[j]){
            mergedarry.push(arr1[i])
            i++
        }
        else{
            mergedarry.push(arr2[j])
            j++
        }
    }
    
    return mergedarry.concat(arr1.slice(i))
        .concat(arr2.slice(j));;

}
let arra=mergeSortedArrays([3,5,], [1,2,4,6]);
console.log(arra);



//////////////////////////////////

function sumOfSquares(arr) {
    let square = arr.map((x) => x * x)
    return square.reduce((acc, arr) => acc + arr)

}
let sumSquares = sumOfSquares([3, 5, 7]);
console.log(sumSquares)

//////////////////
function filterArray(arr, calbackfn) {
    const newarr = [];
    for (let i = 0; i < arr.length; i++) {
        const x = arr[i];
        if (calbackfn(x)) {
            newarr.push(x);
        }
    }
    return newarr;
}
let filteredarray = filterArray(["nesma", "aya", "nada"], ((x) => x.length == 3));

console.log(filteredarray)

////////////
function mapArray(arr, callbackfn) {
    const newarr = []
    for (let i = 0; i < arr.length; i++) {
        x = callbackfn(arr[i])
        newarr.push([arr[i], x])



    }
    return newarr
}
mappedarr = mapArray([4, 6, 9], ((x) => x > 5));
console.log(mappedarr)

///////////
function forEachArray(arr, callbackfn) {
    for (let i = 0; i < arr.length; i++) {
        callbackfn(arr[i])
    }

}
const arr = [3, 6, 4, 8]
forEachArray(arr, (x) => { console.log(x * 2) })

//////////
function findMax(arr) {

    console.log("max number is :" + "" + Math.max(...arr))
}
findMax([4, 8, 4, 20])
/////


function countOccurences(arr, value) {
    count = 0
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] == value) {
            count++
        }
    }
    return count
}
console.log(`the occurence of value is ${countOccurences([5, 4, 7, 9, 5], 5)}`)

//////////////////
function pickKeys(obj, arrkeys) {

    let newobj = new Object()
    objectkeys = Object.keys(obj)
    mainfor: for (let key in obj) {
        nestedfor: for (arrkey of arrkeys) {
            if (key == arrkey) {
                newobj[key] = obj[key]
                break nestedfor

            }

        }

    }
    return newobj
}
console.log(pickKeys({ b: 2, d: 4, c: 5 }, ['b', 'd']))

/////////
function invertObject(obj) {

    let newobj = new Object()

    for (key in obj) {
        newobj[obj[key]] = key


    }
    return newobj

}



console.log(invertObject({ a: 1, b: 2, c: 3 }));
///////////////
function omitKeys(obj, arrofkeys=[]) {

    let newobj = new Object()
    for (key in obj) {
        
       if (!(arrofkeys.includes(key)))
       {
           
            newobj[key] = obj[key]

        }
    }
    return newobj

}


console.log(omitKeys({ a: 1, b: 2, c: 3, d: 4 }, ['b', 'd']))

///////////////
function reverseArray(arr) {
    reversedArr = []
    for (let i = 0; i < arr.length; i++)
        reversedArr.unshift(arr[i])
    return reversedArr
}
console.log(`reversed arr is ${reverseArray([1, 2, 3, 4, 5])}`)


function countOccurences(arr, value) {
    count = 0
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] == value) {
            count++
        }
    }
    return count
}
console.log(`the occurence of value is ${countOccurences([5, 4, 7, 9, 5], 5)}`)


// string manipulation functions
// reverse a string
function reverse_string(str) {
    str = str.split("")
    str_rv = []
    for (let i = str.length - 1; i >= 0; i--) {
        str_rv.push(str[i])
    }

    return str_rv.join("")
};

let st = prompt("Enter the string you want to reverse:")
console.log(reverse_string(st))

// determine the legth of a string by counting its characters
function countChar(str) {
    str = str.split("")
    let count = 0
    for (let i = 0; i <= str.length - 1; i++) {
        count++
    }

    return count
}

let stg = prompt("Please enter the text:")
console.log(countChar(stg))

// another way to determine the length of a string or an array
// without using length()
function len(str) {
    let i = 0; let count = 0;
    while (i >= 0) {
        if (str[i] === undefined) {
            break;
        }
        count++;
        i++;
    }
    return count;
}

console.log(len("emmanuel"))

// capitalize every word in a sentence
function capWords(str) {
    str = str.split("")
    let capWord = []
    let temp = []
    for (let i = 0; i <= str.length - 1; i++) {
        if (str[i] === " " || i === str.length - 1) {
            temp[0] = temp[0].toUpperCase()
            capWord.push(temp.join(""))
            capWord.push(str[i])
            temp = []
        } else {
            temp.push(str[i])
        }
    }

    return capWord.join("")
}

let str = prompt("Enter your sentence:")
console.log(capWords(str))

// another method of capitalizing each word in a sentence
function capWord(a) {
    a = a.split(" ");
    let d = []
    for (let i = 0; i < a.length; i++) {
        let c = a[i];
        d.push(c[0].toUpperCase() + c.slice(1))
    }
    return d.join(" ")
}

console.log(capWord(a))

// Array Functions
// find the minimum and maximum value of an array of numbers
function minMax(arr) {
    let min = arr[0]; let max = arr[0]; let i = 1;
    while (i < arr.length) {
        if (arr[i] < min) {
            min = arr[i];
        } else if (arr[i] > max) {
            max = arr[i];
        }
        i++;
    };
    return [min, max];
}

console.log(minMax([3,5,2]));

// sum of an Array
function arrsum(arr) {
    let sum = arr[0];
    for (let i = 1; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

console.log(arrsum([2, 3, -5]))

// Mathematical Functions
// factorial function
function factorial(num) {
    let result = 1;
    while (num > 1) {
        result *= num;
        num = num - 1;
    }
    return result
}

console.log(factorial(5))

// Prime Numbers
function isPrime(num) {
    let result;
    if (num <= 1) {
        result = "Not a Prime Number";
    } else if (num === 2 || num === 3) {
        result = `The number ${num}, is a prime number`;
    } else {
        let numsqrt = Math.trunc(Math.sqrt(num));
        for (let i = 2; i <= numsqrt; i++) {
            if (num % i === 0) {
                result = "Not a prime number";
                break;
            } else { result = `The number ${num}, is a prime number`; }
        }
    }
    return result;
}

console.log(isPrime(22))

// a function to print fibonacci sequence up to the nth
function fibonacci(num) {
    let result = [];
    if (num <= 0) { result = []; } else if (num === 1) { result = [0]; } else {
        result = [0, 1];
        while (result.length < num) {
            result.push(result[result.length - 1] + result[result.length-2]);
        }
    }
    return result;
}

console.log(fibonacci(6))

// a function to filter an array based on a condition
function arrFilter(arr, str_arg, arg) {
    function fil_param(a) {
        let result;
        switch (str_arg) {
            case "lt":
                result = a < arg;
                break;
            case "gt":
                result = a > arg;
                break;
            case "gteq":
                result = a >= arg;
                break;
            case "lteq":
                result = a <= arg;
                break;
        }
        return result;
    }
    return arr.filter(fil_param);
}

console.log(arrFilter([32, 33, 16, 40], "gt", 18))

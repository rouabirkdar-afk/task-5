// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
function reversed(word) {
    let WordReversed = "";
    for (let i = word.length - 1; i >= 0; i--) {
        WordReversed += word[i];
    }
    return WordReversed;
}
console.log(reversed('javascript'));



// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
function check(word) {
    let toright = '';
    for (let i = 0; i < word.length; i++) {
        toright += word[i];
    }
    let toleft = '';
    for (let i = word.length - 1; i >= 0; i--) {
        toleft += word[i];
    }
    if (toright == toleft) {
        return true;
    }
    else {
        return false;
    }
}
console.log(check('madam'));
console.log(check('hello'));



// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function maximum(array) {
    let max = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i];
        }
    }
    return max;
}
let a = [0, 4, 7, 22, 9, 3];
console.log(maximum(a));




// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function factorial(number) {
    let result = 1;
    for (let i = 1; i <= number; i++) {
        result *= i
    }
    return result;
}
console.log(factorial(5));



// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)


function prime(num) {
    if (num <= 1) return false;
    for (let i = 2; i < num; i++) {
        if (num % i == 0) {
            return "false (because it's divisible by 2 )";
        }
    }
    return "true";
}
console.log(prime(7));
console.log(prime(10));


// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicates(arr) {
    let result = [];
    let con = 0;

    for (let i = 0; i < arr.length; i++) {
        let exists = false;
        for (let j = 0; j < con; j++) {
            if (arr[i] === result[j]) {
                exists = true;
                break;
            }
        }
        if (!exists) {
            result[con] = arr[i];
            ++con
        }
    }
    return result;
}

console.log(removeDuplicates([1, 2, 3, 2, 1, 4, 6, 4, 3]));



// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55


function findMissingNumber(arr) {
    let n = arr.length + 1;

    let check = [];
    for (let i = 0; i <= n; i++) {
        check[i] = 0;
    }

    for (let j = 0; j < arr.length; j++) {
        let num = arr[j];
        check[num] = 1;
    }

    for (let k = 1; k <= n; k++) {
        if (check[k] == 0) {
            return k;
        }
    }
}

let nums = [1, 2, 3, 4, 6, 7, 8, 9];
console.log(nums);
console.log(findMissingNumber(nums));




// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"


function capitalizeSentence(str) {
    let result = "";
    let makeCapital = true;

    for (let i = 0; i < str.length; i++) {
        let ch = str[i];
        let cap = ch.charCodeAt(0);

        if (makeCapital === true) {
            if (cap >= 97 && cap <= 122) {
                ch = String.fromCharCode(cap - 32);
            }
            makeCapital = false;
        }
        if (ch === " ") {
            makeCapital = true;
        }

        result += ch;
    }

    return result;
}


console.log(capitalizeSentence('i love javascript'));




// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false


function Anagram(str1, str2) {
    if (str1.length != str2.length) {
        return false;
    }
    let cont = [];
    for (let i = 0; i < 26; i++) {
        cont[i] = 0;
    }

    for (let j = 0; j < str1.length; j++) {
        let index = str1[j].charCodeAt(0) - 97;
        cont[index] += 1;
    }

    for (let k = 0; k < str2.length; k++) {
        var index2 = str2[k].charCodeAt(0) - 97;
        cont[index2] -= 1;
    }

    for (let x = 0; x < 26; x++) {
        if (cont[x] != 0) {
            return false;
        }
    }

    return true;
}



console.log(Anagram("listen", "silent"));







// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]



function chunkArray(arr, size) {
    let result = [];
    let temp = [];
    let tempIndex = 0;
    let resultIndex = 0;

    for (let i = 0; i < arr.length; i++) {
        temp[tempIndex] = arr[i];
        tempIndex++;

        if (tempIndex === size) {
            result[resultIndex] = temp;
            resultIndex++;

            temp = [];
            tempIndex = 0;
        }
    }

    if (tempIndex > 0) {
        result[resultIndex] = temp;
    }

    return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3))


// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function findPair(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] == target) {
                return [arr[i], arr[j]];
            }
        }
    }

    return null;
}

console.log(findPair([10, 5, 2, 7, 8, 3], 10))
console.log(findPair([10, 5, 2, 7, 8, 3], 12))




// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]


function rotateLeft(arr, n) {
    for (let i = 0; i < n; i++) {
        if (arr.length == 0) {
            return arr;
        }
        let first = arr[0];

        for (let j = 0; j < arr.length - 1; j++) {
            arr[j] = arr[j + 1];
        }

        arr[arr.length - 1] = first;

        return arr;
    }
}

console.log(rotateLeft([1, 2, 3, 4, 5], 2));





// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]


function findIntersection(arr1, arr2) {
    let result = [];
    let index = 0;

    for (let i = 0; i < arr1.length; i++) {
        let current = arr1[i];

        for (let j = 0; j < arr2.length; j++) {
            if (current === arr2[j]) {
                result[index] = current;
                index++;
                break; 
            }
        }
    }

    return result;
}



console.log(findIntersection([1, 2, 3, 4], [3, 4, 5, 6]));




// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

function countChar(str) {
    let freq = {};

    for (let i = 0; i < str.length; i++) {
        let c = str[i];

        if (freq[c] == undefined) {
            freq[c] = 1;
        }
        else {
            freq[c] += 1;
        }
    }

    return freq;
}

console.log(countChar("hello"));



// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]


function flatten(arr, res) {
    if (res == undefined) {
        res = [];
    }

    let rindex = res.length;

    for (let i = 0; i < arr.length; i++) {
        let item = arr[i];

        if (typeof item != "object") {
            res[rindex] = item;
            rindex++;
        }

        else {
            flatten(item, res);
            rindex = res.length;
        }
    }

    return res;
}

console.log(flatten([1, [2, 3], [4, [5, 6]]]));




// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"


function LongestWord(sen) {
    let longest = "";
    let counter = "";

    for (let i = 0; i < sen.length; i++) {
        let ch = sen[i];

        if (ch !== " ") {
            counter += ch;
        }
        else {

            if (counter.length > longest.length) {
                longest = counter;
            }
            counter = "";
        }
    }
    return longest;
}


console.log(LongestWord("The quick brown fox jumped over the lazy dog"));




// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'


function mostFrequentElement(arr) {
    let freq = {};      // لتخزين التكرار
    let most = null;    // العنصر الأكثر تكراراً
    let Count = 0;   // عدد مرات تكراره

    // عدّ التكرار
    for (let i = 0; i < arr.length; i++) {
        let element = arr[i];

        if (freq[element] == undefined) {
            freq[element] = 1;
        } else {
            freq[element] += 1;
        }
    }

    // إيجاد العنصر الأكثر تكراراً
    for (let x in freq) {
        if (freq[x] > Count) {
            Count = freq[x];
            most = x;
        }
    }

    return most;
}



console.log(mostFrequentElement([1, 2, 3, 2, 2, 4, 5, 2]));





// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)


function sortByProperty(arr, prop) {
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j][prop] > arr[j + 1][prop]) {
                // تبديل العناصر (swap)
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }

        }
    }
    return arr;
}
let p = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
]
console.log(sortByProperty(p, 'age'));




// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)


function firstNonRepeating(str) {
    for (let i = 0; i < str.length; i++) {
        let count = 0;

        for (let j = 0; j <= str.length; j++) {
            if (str[i] == str[j]) {
                count++;
            }
        }

        if (count == 1) {
            return str[i];
        }
    }

    return null;
}

console.log(firstNonRepeating("aabbcc"));
console.log(firstNonRepeating("swiss"));

// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetricDiffence(x, y) {
    let result = [];
    let k = 0;

    for (let i = 0; i < x.length; i++) {
        let exists = false;

        for (let j = 0; j < y.length; j++) {
            if (x[i] == y[j]) {
                exists = true;
                break;
            }
        }

        if (!exists) {
            result[k] = x[i];
            k++;
        }
    }

    for (let i = 0; i < y.length; i++) {
        let exists = false;

        for (let j = 0; j < x.length; j++) {
            if (y[i] == x[j]) {
                exists = true;
                break;
            }
        }

        if (!exists) {
            result[k] = y[i];
            k++;
        }
    }

    return result;
}

console.log(symmetricDiffence([1, 3, 5, 7, 8], [8, 9, 10]));
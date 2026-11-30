
/*
=========================================================
       JAVASCRIPT PRACTICE & PROBLEM-SOLVING
=========================================================

PROBLEM-SOLVING APPROACH:

Whenever you get a coding problem:

1. Understand the problem.
2. Identify the input and expected output.
3. Think of edge cases.
4. Choose the appropriate approach.
5. Write the code.
6. Test with different inputs.
7. Analyze time and space complexity.

TIME COMPLEXITY:

O(1)       -> Constant time
O(log n)   -> Logarithmic time
O(n)       -> Linear time
O(n log n) -> Linearithmic time
O(n²)      -> Quadratic time

SPACE COMPLEXITY:

Measures the extra memory used by an algorithm.


=========================================================
1. COMMON CODING PATTERNS
=========================================================

Coding patterns are reusable approaches to solving
common programming problems.

IMPORTANT PATTERNS:

1. Iteration
2. Two pointers
3. Sliding window
4. Frequency counter
5. Hash map / lookup
6. Recursion
7. Sorting and searching


-------------------------
A. ITERATION
-------------------------

Used to traverse arrays, strings, and objects.
*/

{
    const numbers = [10, 20, 30, 40];

    for (let i = 0; i < numbers.length; i++) {
        console.log(numbers[i]);
    }

    // Using for...of
    for (const num of numbers) {
        console.log(num);
    }
}

/*
-------------------------
B. SLIDING WINDOW
-------------------------

Used to solve problems involving continuous portions
of an array or string.

Example:
Find the maximum sum of 3 consecutive elements.
*/

{
    function maxSubarraySum(arr, k) {

        if (k > arr.length || k <= 0) {
            return null;
        }

        let windowSum = 0;

        // Calculate the first window
        for (let i = 0; i < k; i++) {
            windowSum += arr[i];
        }

        let maxSum = windowSum;

        // Slide the window
        for (let i = k; i < arr.length; i++) {

            windowSum += arr[i];
            windowSum -= arr[i - k];

            maxSum = Math.max(maxSum, windowSum);
        }

        return maxSum;
    }

    console.log(maxSubarraySum([2, 1, 5, 1, 3, 2], 3));
    // 9 (5 + 1 + 3)

}

/*
TIME COMPLEXITY: O(n)
SPACE COMPLEXITY: O(1)

Without sliding window, repeatedly calculating each
window could take O(n * k) time.

Sliding window avoids unnecessary repeated calculations.


=========================================================
2. ARRAY PROBLEMS
=========================================================

Arrays are used to store multiple values in a single
variable.

COMMON ARRAY METHODS:

push()       -> Adds element at the end
pop()        -> Removes last element
shift()      -> Removes first element
unshift()    -> Adds element at the beginning
slice()      -> Returns a portion of an array
splice()     -> Adds/removes elements in original array
map()        -> Transforms elements
filter()     -> Filters elements
reduce()     -> Reduces array to one value
find()       -> Finds first matching element
includes()   -> Checks whether value exists
indexOf()    -> Returns first matching index


-------------------------
PROBLEM 1: FIND LARGEST ELEMENT
-------------------------
*/

{
    function findLargest(arr) {

        if (arr.length === 0) {
            return null;
        }

        let largest = arr[0];

        for (let i = 1; i < arr.length; i++) {

            if (arr[i] > largest) {
                largest = arr[i];
            }

        }

        return largest;
    }

    console.log(findLargest([10, 50, 20, 80, 30]));
    // 80
}

/*
TIME: O(n)
SPACE: O(1)


-------------------------
PROBLEM 2: FIND SECOND LARGEST DISTINCT ELEMENT
-------------------------
*/

{
    function secondLargest(arr) {

        let largest = -Infinity;
        let second = -Infinity;

        for (let num of arr) {

            if (num > largest) {

                second = largest;
                largest = num;

            } else if (num < largest && num > second) {

                second = num;

            }

        }

        return second === -Infinity ? null : second;
    }

    console.log(secondLargest([10, 50, 30, 80, 80]));
    // 50
}

/*
This solution finds the second DISTINCT largest element.

TIME: O(n)
SPACE: O(1)


-------------------------
PROBLEM 3: REVERSE AN ARRAY
-------------------------
*/

{
    function reverseArray(arr) {

        let reversed = [];

        for (let i = arr.length - 1; i >= 0; i--) {
            reversed.push(arr[i]);
        }

        return reversed;
    }

    console.log(reverseArray([1, 2, 3, 4]));
    // [4, 3, 2, 1]
}

/*
TIME: O(n)
SPACE: O(n)


-------------------------
PROBLEM 4: REMOVE DUPLICATES
-------------------------
*/

{
    function removeDuplicates(arr) {

        return [...new Set(arr)];

    }

    console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));
    // [1, 2, 3, 4]
}

/*
Using Set removes duplicate values.

TIME: O(n) average
SPACE: O(n)


-------------------------
PROBLEM 5: FIND MISSING NUMBER
-------------------------

Array contains numbers from 1 to n with one missing.
*/

{
    function findMissing(arr, n) {

        let expectedSum = n * (n + 1) / 2;

        let actualSum = 0;

        for (let num of arr) {
            actualSum += num;
        }

        return expectedSum - actualSum;
    }

    console.log(findMissing([1, 2, 4, 5], 5));
    // 3
}

/*
TIME: O(n)
SPACE: O(1)

Assumption: Numbers are distinct and exactly one
number from 1 to n is missing.


-------------------------
PROBLEM 6: SUM OF ARRAY ELEMENTS
-------------------------
*/

{
    function arraySum(arr) {

        let sum = 0;

        for (let num of arr) {
            sum += num;
        }

        return sum;
    }

    console.log(arraySum([10, 20, 30]));
    // 60
}

/*
Alternative using reduce():

const sum = arr.reduce((total, num) => total + num, 0);


-------------------------
PROBLEM 7: FIND EVEN NUMBERS
-------------------------
*/

{
    function findEven(arr) {

        return arr.filter(num => num % 2 === 0);

    }

    console.log(findEven([1, 2, 3, 4, 5, 6]));
    // [2, 4, 6]
}


/*
=========================================================
3. STRING PROBLEMS
=========================================================

A string is a sequence of characters.

COMMON STRING METHODS:

length
toUpperCase()
toLowerCase()
trim()
slice()
substring()
replace()
replaceAll()
split()
includes()
indexOf()
charAt()

IMPORTANT:

Strings are immutable in JavaScript.
String methods return new strings instead of
modifying the original string.


-------------------------
PROBLEM 1: REVERSE A STRING
-------------------------
*/

{
    function reverseString(str) {

        let reversed = "";

        for (let i = str.length - 1; i >= 0; i--) {
            reversed += str[i];
        }

        return reversed;
    }

    console.log(reverseString("hello"));
    // olleh
}

/*
Alternative:

"hello".split("").reverse().join("")

TIME: O(n)


-------------------------
PROBLEM 2: CHECK PALINDROME
-------------------------

A palindrome reads the same forward and backward.
*/

{
    function isPalindrome(str) {

        let reversed = str.split("").reverse().join("");

        return str === reversed;
    }

    console.log(isPalindrome("madam")); // true
    console.log(isPalindrome("hello")); // false
}

/*
TIME: O(n)
SPACE: O(n)

This version is case-sensitive and considers spaces
and punctuation.


-------------------------
PROBLEM 3: COUNT VOWELS
-------------------------
*/

{
    function countVowels(str) {

        let count = 0;

        for (let char of str.toLowerCase()) {

            if ("aeiou".includes(char)) {
                count++;
            }

        }

        return count;
    }

    console.log(countVowels("JavaScript"));
    // 3
}

/*
TIME: O(n)


-------------------------
PROBLEM 4: CHECK ANAGRAM
-------------------------

Two strings are anagrams if they contain the same
characters with the same frequencies.
*/

{
    function areAnagrams(str1, str2) {

        if (str1.length !== str2.length) {
            return false;
        }

        const sorted1 = str1.split("").sort().join("");
        const sorted2 = str2.split("").sort().join("");

        return sorted1 === sorted2;
    }

    console.log(areAnagrams("listen", "silent"));
    // true
}

/*
TIME: O(n log n)

This version is case-sensitive and does not ignore spaces.


-------------------------
PROBLEM 5: CAPITALIZE FIRST LETTER OF EACH WORD
-------------------------
*/

{
    function capitalizeWords(str) {

        return str
            .split(" ")
            .map(word => {

                if (word.length === 0) {
                    return word;
                }

                return word[0].toUpperCase() +
                    word.slice(1).toLowerCase();

            })
            .join(" ");
    }

    console.log(capitalizeWords("hello world"));
    // Hello World
}


/*
-------------------------
PROBLEM 6: COUNT CHARACTERS
-------------------------
*/

{
    function countCharacters(str) {

        const frequency = {};

        for (let char of str) {

            frequency[char] = (frequency[char] || 0) + 1;

        }

        return frequency;
    }

    console.log(countCharacters("hello"));

    // {
    //   h: 1,
    //   e: 1,
    //   l: 2,
    //   o: 1
    // }
}


/*
=========================================================
4. OBJECT PROBLEMS
=========================================================

Objects store data in key-value pairs.

EXAMPLE:
*/

{
    const student = {
        name: "Rahul",
        age: 21,
        marks: 85
    };

    console.log(student.name);
    console.log(student["age"]);
}

/*
COMMON OBJECT METHODS:

Object.keys(obj)
Returns an array of keys.

Object.values(obj)
Returns an array of values.

Object.entries(obj)
Returns an array of key-value pairs.

Object.assign()
Copies properties from source objects into a target.

Spread operator (...)
Creates a shallow copy.


-------------------------
PROBLEM 1: COUNT OBJECT PROPERTIES
-------------------------
*/

{
    function countProperties(obj) {

        return Object.keys(obj).length;

    }

    console.log(countProperties({
        name: "Rahul",
        age: 21,
        city: "Delhi"
    }));

    // 3
}

/*
-------------------------
PROBLEM 2: MERGE TWO OBJECTS
-------------------------
*/

{
    const obj1 = {
        name: "Rahul",
        age: 21
    };

    const obj2 = {
        city: "Delhi",
        course: "CSE"
    };

    const mergedObject = {
        ...obj1,
        ...obj2
    };

    console.log(mergedObject);
}

/*
If both objects have the same property,
the value from the later object overwrites the earlier one.


-------------------------
PROBLEM 3: FIND PROPERTY
-------------------------
*/

{
    function hasProperty(obj, key) {

        return Object.hasOwn(obj, key);

    }

    const user = {
        name: "Rahul",
        age: 21
    };

    console.log(hasProperty(user, "name")); // true
    console.log(hasProperty(user, "city")); // false
}

/*
Object.hasOwn() checks whether an object has
the specified own property.


-------------------------
PROBLEM 4: CONVERT OBJECT INTO ARRAY
-------------------------
*/

{
    const person = {
        name: "Rahul",
        age: 21
    };

    console.log(Object.keys(person));
    // ["name", "age"]

    console.log(Object.values(person));
    // ["Rahul", 21]

    console.log(Object.entries(person));
    // [["name", "Rahul"], ["age", 21]]
}


/*
=========================================================
5. RECURSION
=========================================================

WHAT IS RECURSION?

Recursion is a technique in which a function calls itself
to solve a smaller version of the same problem.

Every recursive function needs:

1. Base case
   Condition that stops recursion.

2. Recursive case
   Function calls itself with a smaller problem.

EXAMPLE 1: COUNTDOWN
*/

{
    function countdown(n) {

        if (n === 0) {
            console.log("Done!");
            return;
        }

        console.log(n);

        countdown(n - 1);
    }

    countdown(5);

    // 5
    // 4
    // 3
    // 2
    // 1
    // Done!
}

/*
EXAMPLE 2: FACTORIAL

5! = 5 * 4 * 3 * 2 * 1
*/

{
    function factorial(n) {

        if (n < 0) {
            return null;
        }

        if (n === 0 || n === 1) {
            return 1;
        }

        return n * factorial(n - 1);
    }

    console.log(factorial(5)); // 120
}

/*
EXPLANATION:

factorial(5)
= 5 * factorial(4)
= 5 * 4 * factorial(3)
= 5 * 4 * 3 * factorial(2)
= 5 * 4 * 3 * 2 * factorial(1)
= 5 * 4 * 3 * 2 * 1
= 120

TIME: O(n)
SPACE: O(n) because of the call stack.


EXAMPLE 3: FIBONACCI

Each number is the sum of the previous two numbers.

0, 1, 1, 2, 3, 5, 8...
*/

{
    function fibonacci(n) {

        if (n <= 1) {
            return n;
        }

        return fibonacci(n - 1) + fibonacci(n - 2);
    }

    console.log(fibonacci(6)); // 8
}

/*
This simple recursive implementation has exponential
time complexity, approximately O(2^n).

It is inefficient for large inputs.

EXAMPLE 4: SUM OF ARRAY USING RECURSION
*/

{
    function recursiveSum(arr) {

        if (arr.length === 0) {
            return 0;
        }

        return arr[0] + recursiveSum(arr.slice(1));
    }

    console.log(recursiveSum([1, 2, 3, 4]));
    // 10
}

/*
IMPORTANT:

Recursion is useful for:
- Tree traversal
- Nested objects
- Factorial
- Fibonacci
- Divide and conquer algorithms

Without a proper base case, recursion can continue
until the call stack overflows.


=========================================================
6. SEARCHING
=========================================================

Searching means finding a particular element
in a collection of data.

Two common searching algorithms:

1. Linear Search
2. Binary Search


-------------------------
A. LINEAR SEARCH
-------------------------

Checks each element one by one until the target
is found or the array ends.
*/

{
    function linearSearch(arr, target) {

        for (let i = 0; i < arr.length; i++) {

            if (arr[i] === target) {
                return i;
            }

        }

        return -1;
    }

    console.log(linearSearch([10, 20, 30, 40], 30));
    // 2

    console.log(linearSearch([10, 20, 30], 50));
    // -1
}

/*
TIME COMPLEXITY:

Best case: O(1)
Worst case: O(n)

Works on sorted and unsorted arrays.


-------------------------
B. BINARY SEARCH
-------------------------

Binary search repeatedly divides the search space
into two halves.

IMPORTANT:

The array must be sorted.

*/

{
    function binarySearch(arr, target) {

        let left = 0;
        let right = arr.length - 1;

        while (left <= right) {

            let mid = Math.floor((left + right) / 2);

            if (arr[mid] === target) {
                return mid;
            }

            if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }

        }

        return -1;
    }

    console.log(binarySearch([10, 20, 30, 40, 50], 40));
    // 3
}

/*
TIME COMPLEXITY:

Best case: O(1)
Worst case: O(log n)

SPACE COMPLEXITY: O(1)

LINEAR VS BINARY SEARCH:

Linear:
- Checks elements one by one.
- Works on unsorted arrays.
- Worst case O(n).

Binary:
- Divides search range in half.
- Requires sorted data.
- Worst case O(log n).


=========================================================
7. SORTING
=========================================================

Sorting means arranging data in a particular order.

Examples:
Ascending:  1, 2, 3, 4, 5
Descending: 5, 4, 3, 2, 1


-------------------------
A. JAVASCRIPT SORT()
-------------------------
*/

{
    const numbers = [40, 10, 30, 20];

    // Ascending order
    numbers.sort((a, b) => a - b);

    console.log(numbers);
    // [10, 20, 30, 40]

    // Descending order
    numbers.sort((a, b) => b - a);

    console.log(numbers);
    // [40, 30, 20, 10]
}

/*
IMPORTANT:

By default, sort() converts values to strings
and sorts them lexicographically.

Example:

[10, 2, 30].sort()

May produce:
[10, 2, 30]

For numeric sorting, use a comparison function.

sort() modifies the original array.

For a non-mutating alternative, use toSorted()
in environments that support it, or sort a copy.


-------------------------
B. BUBBLE SORT
-------------------------

Repeatedly compares adjacent elements and swaps them
if they are in the wrong order.
*/

{
    function bubbleSort(arr) {

        const result = [...arr];

        for (let i = 0; i < result.length; i++) {

            for (let j = 0; j < result.length - i - 1; j++) {

                if (result[j] > result[j + 1]) {

                    let temp = result[j];

                    result[j] = result[j + 1];

                    result[j + 1] = temp;

                }

            }

        }

        return result;
    }

    console.log(bubbleSort([5, 3, 8, 1, 2]));
    // [1, 2, 3, 5, 8]
}

/*
TIME COMPLEXITY:

Average: O(n²)
Worst: O(n²)

SPACE: O(n) in this example because a copy is created.


-------------------------
C. SELECTION SORT
-------------------------

Finds the smallest element and places it
at the beginning of the unsorted section.
*/

{
    function selectionSort(arr) {

        const result = [...arr];

        for (let i = 0; i < result.length; i++) {

            let minIndex = i;

            for (let j = i + 1; j < result.length; j++) {

                if (result[j] < result[minIndex]) {
                    minIndex = j;
                }

            }

            let temp = result[i];

            result[i] = result[minIndex];

            result[minIndex] = temp;

        }

        return result;
    }

    console.log(selectionSort([64, 25, 12, 22, 11]));
    // [11, 12, 22, 25, 64]
}

/*
TIME: O(n²)
SPACE: O(n) in this copy-based implementation.


-------------------------
D. INSERTION SORT
-------------------------

Builds a sorted section by inserting each new element
into its correct position.
*/

{
    function insertionSort(arr) {

        const result = [...arr];

        for (let i = 1; i < result.length; i++) {

            let current = result[i];

            let j = i - 1;

            while (j >= 0 && result[j] > current) {

                result[j + 1] = result[j];

                j--;

            }

            result[j + 1] = current;

        }

        return result;
    }

    console.log(insertionSort([5, 3, 4, 1, 2]));
    // [1, 2, 3, 4, 5]
}

/*
TIME:

Best: O(n)
Average: O(n²)
Worst: O(n²)

SPACE: O(n) in this copy-based implementation.


SORTING ALGORITHM COMPARISON:

Bubble Sort:
Repeatedly swaps adjacent elements.

Selection Sort:
Selects the smallest element and places it correctly.

Insertion Sort:
Inserts each element into the sorted section.

JavaScript sort():
Uses a built-in sorting algorithm.
For modern ECMAScript, its sort is stable.


=========================================================
8. FREQUENCY COUNTERS
=========================================================

WHAT IS A FREQUENCY COUNTER?

A frequency counter stores how many times
each value appears.

It is usually implemented using:
- Objects
- Map

It helps avoid nested loops in many problems.

EXAMPLE 1: COUNT FREQUENCY
*/

{
    function frequencyCounter(arr) {

        const frequency = {};

        for (let num of arr) {

            frequency[num] = (frequency[num] || 0) + 1;

        }

        return frequency;
    }

    console.log(frequencyCounter([1, 2, 2, 3, 3, 3]));

    // {
    //   1: 1,
    //   2: 2,
    //   3: 3
    // }
}

/*
EXAMPLE 2: CHECK WHETHER TWO ARRAYS HAVE
THE SAME FREQUENCY OF SQUARED VALUES

Input:
[1, 2, 3]
[1, 4, 9]

Output: true
*/

{
    function sameFrequency(arr1, arr2) {

        if (arr1.length !== arr2.length) {
            return false;
        }

        const frequency = {};

        for (let num of arr1) {

            frequency[num * num] =
                (frequency[num * num] || 0) + 1;

        }

        for (let num of arr2) {

            if (!frequency[num]) {
                return false;
            }

            frequency[num]--;

        }

        return true;
    }

    console.log(sameFrequency([1, 2, 3], [1, 4, 9]));
    // true

    console.log(sameFrequency([1, 2, 2], [1, 4, 9]));
    // false
}

/*
TIME: O(n)
SPACE: O(n)

EXAMPLE 3: FIND FIRST NON-REPEATING CHARACTER
*/

{
    function firstNonRepeating(str) {

        const frequency = {};

        for (let char of str) {

            frequency[char] = (frequency[char] || 0) + 1;

        }

        for (let char of str) {

            if (frequency[char] === 1) {
                return char;
            }

        }

        return null;
    }

    console.log(firstNonRepeating("aabbcde"));
    // c
}

/*
WHY USE FREQUENCY COUNTERS?

Instead of comparing every element with every other
element using nested loops, we store counts in an object.

This often reduces O(n²) solutions to O(n).


=========================================================
9. TWO-POINTER PATTERN
=========================================================

WHAT IS THE TWO-POINTER PATTERN?

Two pointers are used to track two positions
in an array or string.

They can move:
- Towards each other.
- In the same direction.
- At different speeds.

Common use cases:
- Pair sum
- Reversing arrays
- Checking palindromes
- Removing duplicates
- Merging sorted arrays


-------------------------
PROBLEM 1: PAIR SUM IN SORTED ARRAY
-------------------------

Find two numbers whose sum equals the target.
*/

{
    function twoSumSorted(arr, target) {

        let left = 0;
        let right = arr.length - 1;

        while (left < right) {

            let sum = arr[left] + arr[right];

            if (sum === target) {

                return [left, right];

            } else if (sum < target) {

                left++;

            } else {

                right--;

            }

        }

        return null;
    }

    console.log(twoSumSorted([1, 2, 4, 6, 8, 9], 10));
    // [1, 4] -> 2 + 8 = 10
}

/*
TIME: O(n)
SPACE: O(1)

IMPORTANT:

This approach requires a sorted array.


-------------------------
PROBLEM 2: CHECK PALINDROME USING TWO POINTERS
-------------------------
*/

{
    function isPalindromeTwoPointer(str) {

        let left = 0;
        let right = str.length - 1;

        while (left < right) {

            if (str[left] !== str[right]) {
                return false;
            }

            left++;
            right--;

        }

        return true;
    }

    console.log(isPalindromeTwoPointer("madam")); // true
    console.log(isPalindromeTwoPointer("hello")); // false
}

/*
TIME: O(n)
SPACE: O(1)


-------------------------
PROBLEM 3: REMOVE DUPLICATES FROM SORTED ARRAY
-------------------------
*/

{
    function removeSortedDuplicates(arr) {

        if (arr.length === 0) {
            return [];
        }

        let position = 0;

        for (let i = 1; i < arr.length; i++) {

            if (arr[i] !== arr[position]) {

                position++;

                arr[position] = arr[i];

            }

        }

        return arr.slice(0, position + 1);
    }

    console.log(removeSortedDuplicates([1, 1, 2, 2, 3, 4, 4]));
    // [1, 2, 3, 4]
}

/*
This modifies the original array.

TIME: O(n)
EXTRA SPACE: O(1), excluding the returned slice.


=========================================================
10. COMMON INTERVIEW QUESTIONS
=========================================================

Q1. What is the difference between map() and filter()?

map():
Transforms every element and returns a new array.

filter():
Returns only elements that satisfy a condition.

Example:
*/

{
    const nums = [1, 2, 3, 4];

    const mapped = nums.map(n => n * 2);

    const filtered = nums.filter(n => n % 2 === 0);

    console.log(mapped);   // [2, 4, 6, 8]
    console.log(filtered); // [2, 4]
}

/*
Q2. What is the difference between forEach() and map()?

forEach():
Executes a callback for each element.
Returns undefined.

map():
Creates and returns a new array.

Q3. What is the difference between slice() and splice()?

slice():
Returns a portion of an array.
Does not modify the original array.

splice():
Adds, removes, or replaces elements.
Modifies the original array.

Q4. What is the difference between == and ===?

==:
Compares after type conversion when necessary.

===:
Compares without type conversion.

Q5. What is the difference between null and undefined?

undefined:
A variable declared but not assigned a value.

null:
An intentional absence of a value.

Q6. What is the difference between let, const, and var?

var:
Function-scoped.

let:
Block-scoped and can be reassigned.

const:
Block-scoped and cannot be reassigned.

Q7. What is a callback function?

A function passed as an argument to another function.

Q8. What is a closure?

A function that retains access to its outer lexical scope.

Q9. What is recursion?

A function calling itself until a base condition is met.

Q10. What is the difference between linear and binary search?

Linear search:
Checks elements one by one. O(n).

Binary search:
Divides a sorted search space in half. O(log n).

Q11. What is the difference between stack and queue?

Stack:
LIFO - Last In, First Out.

Queue:
FIFO - First In, First Out.

Q12. What is the difference between mutable and immutable?

Mutable:
Original data can be modified.

Immutable:
Changes are made by creating new data.

Q13. What is NaN?

NaN means Not-a-Number.
It represents an invalid numeric result.

Q14. What does typeof do?

Returns the type of a value as a string.

Q15. What is the event loop?

It coordinates execution of synchronous code
and queued asynchronous callbacks.

Q16. What is the difference between synchronous
and asynchronous JavaScript?

Synchronous:
Statements execute one after another.

Asynchronous:
Some operations complete later without blocking
the main JavaScript execution flow.

Q17. What is Big O notation?

It describes how an algorithm's time or space
requirements grow as input size increases.

Q18. What is the difference between shallow copy
and deep copy?

Shallow copy:
Copies only the first level.
Nested references may be shared.

Deep copy:
Copies nested structures too.

Q19. What is a Set?

A collection that stores unique values.

Q20. What is a Map?

A collection of key-value pairs where keys can
be of any type.


=========================================================
          IMPORTANT CODING PRACTICE QUESTIONS
=========================================================

Try solving these without looking at the solutions.

ARRAYS:
1. Find the largest element in an array.
2. Find the second largest element.
3. Reverse an array.
4. Remove duplicates.
5. Find the missing number.
6. Find the sum of array elements.
7. Find even and odd numbers.
8. Move all zeros to the end.
9. Find the intersection of two arrays.
10. Rotate an array by k positions.

STRINGS:
1. Reverse a string.
2. Check whether a string is a palindrome.
3. Count vowels and consonants.
4. Check whether two strings are anagrams.
5. Find the first non-repeating character.
6. Count the frequency of each character.
7. Find the longest word in a sentence.
8. Remove duplicate characters.
9. Capitalize every word.
10. Check whether a string contains only digits.

OBJECTS:
1. Count object properties.
2. Merge two objects.
3. Find whether a property exists.
4. Convert object into an array.
5. Find the object with the highest marks
   from an array of student objects.

RECURSION:
1. Find factorial of a number.
2. Generate Fibonacci numbers.
3. Calculate the sum of digits.
4. Reverse a string recursively.
5. Calculate the sum of array elements.

SEARCHING AND SORTING:
1. Implement linear search.
2. Implement binary search.
3. Implement bubble sort.
4. Implement selection sort.
5. Implement insertion sort.

PATTERN-BASED:
1. Solve pair sum using two pointers.
2. Find maximum sum of k consecutive elements.
3. Find frequency of array elements.
4. Check whether two arrays have the same frequency.
5. Find the first non-repeating character.


=========================================================
                    END OF NOTES
=========================================================
*/

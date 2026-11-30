
/*
=========================================================
              FUNCTIONAL JAVASCRIPT
=========================================================

WHAT IS FUNCTIONAL PROGRAMMING?

Functional programming is a programming paradigm in which
functions are the main building blocks of a program.

It focuses on:
- Reusable functions
- Avoiding unnecessary data modification
- Pure functions
- Immutability
- Function composition
- Predictable outputs

JavaScript supports functional programming because
functions are first-class citizens.


=========================================================
1. FIRST-CLASS FUNCTIONS
=========================================================

WHAT ARE FIRST-CLASS FUNCTIONS?

In JavaScript, functions are treated like ordinary values.

This means functions can be:

1. Assigned to variables.
2. Passed as arguments to other functions.
3. Returned from other functions.
4. Stored inside arrays and objects.

A. ASSIGNING FUNCTION TO A VARIABLE

*/

const greet = function () {
    console.log("Hello World");
};

greet(); // Hello World

/*
Here, the function is stored inside the variable greet.

B. PASSING FUNCTION AS AN ARGUMENT
*/

function sayHello() {
    console.log("Hello!");
}

function execute(callback) {
    callback();
}

execute(sayHello); // Hello!

/*
Here, sayHello is passed as an argument to execute.

C. RETURNING A FUNCTION
*/

function outerFunction() {

    return function () {
        console.log("Returned function executed");
    };

}

const returnedFunction = outerFunction();

returnedFunction();

/*
D. STORING FUNCTIONS IN ARRAYS
*/

const operations = [

    function (a, b) {
        return a + b;
    },

    function (a, b) {
        return a - b;
    }

];

console.log(operations[0](10, 5)); // 15
console.log(operations[1](10, 5)); // 5

/*
IMPORTANT:

First-class functions mean functions can be treated
like values.

This is a fundamental feature that enables:
- Callbacks
- Higher-order functions
- Closures
- Functional programming


=========================================================
2. HIGHER-ORDER FUNCTIONS
=========================================================

WHAT IS A HIGHER-ORDER FUNCTION?

A higher-order function is a function that does
at least one of the following:

1. Accepts another function as an argument.
2. Returns another function.

EXAMPLE 1: FUNCTION AS AN ARGUMENT
*/

function calculate(a, b, operation) {

    return operation(a, b);

}

function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

console.log(calculate(10, 5, add));      // 15
console.log(calculate(10, 5, multiply)); // 50

/*
Here:
- calculate is a higher-order function.
- add and multiply are callback functions.

EXAMPLE 2: FUNCTION RETURNING ANOTHER FUNCTION
*/

function multiplier(factor) {

    return function (number) {
        return number * factor;
    };

}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

/*
BUILT-IN HIGHER-ORDER FUNCTIONS:

JavaScript arrays provide methods that accept
callback functions.

1. map()
   Creates a new array by transforming every element.

*/

const numbers = [1, 2, 3, 4];

const doubled = numbers.map(num => num * 2);

console.log(doubled); // [2, 4, 6, 8]

/*
2. filter()
   Creates a new array containing elements
   that satisfy a condition.
*/

const evenNumbers = numbers.filter(num => num % 2 === 0);

console.log(evenNumbers); // [2, 4]

/*
3. reduce()
   Reduces an array to a single value.
*/

const sum = numbers.reduce((total, num) => {
    return total + num;
}, 0);

console.log(sum); // 10

/*
IMPORTANT:

map(), filter(), and reduce() are higher-order functions
because they accept callback functions.

Every higher-order function uses the concept
of first-class functions.


=========================================================
3. CLOSURES
=========================================================

WHAT IS A CLOSURE?

A closure is created when an inner function remembers
and continues to access variables from its outer
lexical scope, even after the outer function has finished
executing.

In simple words:

A closure allows a function to remember variables
from the place where it was created.

EXAMPLE:
*/

function outer() {

    let message = "Hello";

    function inner() {
        console.log(message);
    }

    return inner;
}

const myFunction = outer();

myFunction(); // Hello

/*
EXPLANATION:

1. outer() is executed.
2. message is created inside outer().
3. inner() is defined inside outer().
4. outer() returns inner.
5. outer() finishes execution.
6. myFunction() calls inner().
7. inner() can still access message.

This happens because of closures.

PRACTICAL USE CASE 1: COUNTER
*/

function createCounter() {

    let count = 0;

    return function () {

        count++;

        return count;

    };

}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

/*
The count variable is preserved between function calls.

It cannot be directly accessed from outside.

PRACTICAL USE CASE 2: DATA PRIVACY
*/

function bankAccount(initialBalance) {

    let balance = initialBalance;

    return {

        deposit(amount) {
            balance += amount;
            console.log("Balance:", balance);
        },

        withdraw(amount) {

            if (amount <= balance) {
                balance -= amount;
                console.log("Balance:", balance);
            } else {
                console.log("Insufficient balance");
            }

        },

        getBalance() {
            return balance;
        }

    };

}

const account = bankAccount(1000);

account.deposit(500);    // Balance: 1500
account.withdraw(200);   // Balance: 1300

console.log(account.getBalance()); // 1300

/*
balance cannot be accessed directly.

console.log(account.balance); // undefined

The returned methods access balance through closure.

PRACTICAL USE CASE 3: FUNCTION FACTORY
*/

function greeting(language) {

    return function (name) {

        if (language === "English") {
            return `Hello ${name}`;
        }

        if (language === "Hindi") {
            return `Namaste ${name}`;
        }

    };

}

const englishGreeting = greeting("English");
const hindiGreeting = greeting("Hindi");

console.log(englishGreeting("Rahul"));
console.log(hindiGreeting("Rahul"));

/*
IMPORTANT:

Closures are useful for:
- Data privacy
- Maintaining state
- Creating counters
- Function factories
- Callbacks and event handlers


=========================================================
4. IMMUTABILITY
=========================================================

WHAT IS IMMUTABILITY?

Immutability means avoiding changes to existing data.

Instead of modifying the original array or object,
we create a new array or object with the required changes.

EXAMPLE 1: ARRAY MUTATION

*/

const originalArray = [10, 20, 30];

// This changes the original array
// originalArray.push(40);

/*
IMMUTABLE APPROACH:
*/

const newArray = [...originalArray, 40];

console.log(originalArray); // [10, 20, 30]
console.log(newArray);      // [10, 20, 30, 40]

/*
EXAMPLE 2: OBJECT MUTATION
*/

const originalUser = {
    name: "Rahul",
    age: 20
};

// This modifies the original object
// originalUser.age = 21;

/*
IMMUTABLE APPROACH:
*/

const updatedUser = {
    ...originalUser,
    age: 21
};

console.log(originalUser.age); // 20
console.log(updatedUser.age);  // 21

/*
EXAMPLE 3: ARRAY MAP
*/

const marks = [70, 80, 90];

const updatedMarks = marks.map(mark => mark + 5);

console.log(marks);        // [70, 80, 90]
console.log(updatedMarks); // [75, 85, 95]

/*
IMPORTANT:

Methods that mutate the original array include:
- push()
- pop()
- shift()
- unshift()
- splice()
- sort()
- reverse()

Methods such as map() and filter() return new arrays.

NOTE:

Spread creates a shallow copy, not a deep copy.
Nested objects may still share references.

Object.freeze() can prevent changes to an object's
own properties, but it is shallow by default.

Immutability is particularly useful in:
- React state management
- Predictable application behavior
- Debugging
- Avoiding accidental side effects


=========================================================
5. PURE FUNCTIONS
=========================================================

WHAT IS A PURE FUNCTION?

A pure function satisfies two main conditions:

1. It always returns the same output for the same input.
2. It does not cause side effects or modify external state.

EXAMPLE OF A PURE FUNCTION:
*/

function addNumbers(a, b) {

    return a + b;

}

console.log(addNumbers(10, 20)); // 30
console.log(addNumbers(10, 20)); // 30

/*
Same input always produces the same output.

EXAMPLE OF AN IMPURE FUNCTION:
*/

let total = 0;

function addToTotal(value) {

    total += value;

    return total;

}

console.log(addToTotal(10)); // 10
console.log(addToTotal(10)); // 20

/*
Why is this impure?

Because:
- It modifies an external variable.
- Its result depends on external state.
- Same input does not always produce the same output.

ANOTHER IMPURE FUNCTION:
*/

function getRandomNumber() {

    return Math.random();

}

/*
This is impure because the same input (no arguments)
does not guarantee the same output.

ANOTHER PURE FUNCTION:
*/

function calculateSquare(number) {

    return number * number;

}

console.log(calculateSquare(5)); // 25

/*
PURE VS IMPURE FUNCTIONS:

Pure:
- Same input gives same output.
- No external state modification.
- No side effects.
- Easier to test and debug.

Impure:
- May depend on external variables.
- May modify external state.
- May perform side effects.
- Output can change even with the same input.

SIDE EFFECTS INCLUDE:

- Modifying global variables
- Changing external objects
- Writing to files
- Making network requests
- Updating the DOM
- Logging to the console

IMPORTANT:

A function can use local variables and still be pure.
The important thing is that it does not cause
observable side effects outside itself.


=========================================================
6. FUNCTION COMPOSITION
=========================================================

WHAT IS FUNCTION COMPOSITION?

Function composition means combining two or more
functions so that the output of one function becomes
the input of another function.

In simple words:

One function's output is passed to another function.

EXAMPLE:
*/

function addFive(number) {

    return number + 5;

}

function multiplyByTwo(number) {

    return number * 2;

}

// Composition: multiplyByTwo(addFive(10))

const result = multiplyByTwo(addFive(10));

console.log(result); // 30

/*
STEP-BY-STEP:

Input = 10

First:
addFive(10)
= 15

Then:
multiplyByTwo(15)
= 30

Final output = 30

CREATING A COMPOSE FUNCTION:
*/

const compose = (f, g) => value => f(g(value));

/*
compose(f, g) means:

f(g(value))

The rightmost function executes first.
*/

const addTen = num => num + 10;
const squareNumber = num => num * num;

const composedFunction = compose(squareNumber, addTen);

console.log(composedFunction(5));

// addTen(5) = 15
// squareNumber(15) = 225
// Output = 225

/*
COMPOSING MULTIPLE FUNCTIONS:
*/

const doubleNumber = num => num * 2;
const addThree = num => num + 3;
const square = num => num * num;

const finalResult = square(addThree(doubleNumber(4)));

console.log(finalResult);

// doubleNumber(4) = 8
// addThree(8) = 11
// square(11) = 121

/*
BENEFITS:

- Code reusability
- Smaller functions
- Better readability
- Easier testing
- Separation of responsibilities


=========================================================
7. CURRYING
=========================================================

WHAT IS CURRYING?

Currying is a technique in which a function that takes
multiple arguments is transformed into a sequence
of functions, each accepting one argument.

NORMAL FUNCTION:
*/

function add(a, b, c) {

    return a + b + c;

}

console.log(add(10, 20, 30)); // 60

/*
CURRIED FUNCTION:
*/

function curriedAdd(a) {

    return function (b) {

        return function (c) {

            return a + b + c;

        };

    };

}

console.log(curriedAdd(10)(20)(30)); // 60

/*
EXPLANATION:

curriedAdd(10) returns a function.

That function receives 20 and returns another function.

The final function receives 30 and returns 60.

ARROW FUNCTION VERSION:
*/

const addCurried = a => b => c => a + b + c;

console.log(addCurried(10)(20)(30)); // 60

/*
PRACTICAL EXAMPLE:
*/

const multiply = a => b => a * b;

const doubleValue = multiply(2);
const tripleValue = multiply(3);

console.log(doubleValue(5)); // 10
console.log(tripleValue(5)); // 15

/*
Here:
multiply(2) creates a function that always
multiplies its argument by 2.

BENEFITS OF CURRYING:

- Function reusability
- Partial application
- Easier function composition
- Avoids repeatedly passing the same arguments

IMPORTANT:

Currying:
Transforms a function with multiple arguments
into a sequence of one-argument functions.

Partial application:
Creates a new function by fixing some arguments
of an existing function.

They are related but not the same concept.


=========================================================
              QUICK REVISION SUMMARY
=========================================================

1. FIRST-CLASS FUNCTIONS

Functions are treated like values.
They can be assigned, passed, returned, and stored.

2. HIGHER-ORDER FUNCTIONS

Functions that accept other functions or return functions.

3. CLOSURES

Functions remember variables from their outer scope,
even after the outer function has finished executing.

4. IMMUTABILITY

Avoid changing existing data.
Create new arrays or objects instead.

5. PURE FUNCTIONS

Same input produces same output.
No external side effects.

6. FUNCTION COMPOSITION

Combining functions so one function's output
becomes another function's input.

7. CURRYING

Converting a function with multiple arguments
into a sequence of functions.


=========================================================
                    END OF NOTES
=========================================================
*/

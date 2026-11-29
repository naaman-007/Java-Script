// Q2
function greetStudent(name) {
    return `Hello ${name}, welcome to CodingGita!`;
}
console.log("2.", greetStudent("Asha"));
console.log("2.", greetStudent("Ravi"));
// Q3
console.log("3.", sayHello());
function sayHello() {
    return "Hello from a hoisted function!";
}
// Q4
const calculateAverage = function (a, b, c) {
    return (a + b + c) / 3;
};
console.log("4. Average:", calculateAverage(80, 90, 70));
// Q5
function multiply(x, y) {
    return x * y;
}
console.log("5. Product:", multiply(12, 5));
// Q6
function isEven(number) {
    return number % 2 === 0;
}
console.log("6. Is 24 even?", isEven(24));
console.log("6. Is 17 even?", isEven(17));

// Q7
function findPercentage(obtainedMarks, totalMarks) {
    return (obtainedMarks / totalMarks) * 100;
}
console.log("7. Percentage:", findPercentage(456, 500) + "%");

// Q8
function showMessage() {
    console.log("8. Message printed inside the function");
}
console.log("8. Returned value:", showMessage());

// Q9
const calculateSimpleInterest = function (principal, rate, time) {
    return (principal * rate * time) / 100;
};
console.log("9. Simple interest:", calculateSimpleInterest(10000, 5, 2));

// Q10
function studentMessage(name, marks) {
    return `Student ${name} has scored ${marks} marks.`;
}
console.log("10.", studentMessage("Asha", 85));
console.log("10.", studentMessage("Ravi", 72));

// Q11
function displayAge() {
    let age = 20;
    console.log("11. Age inside function:", age);
}
displayAge();
try {
    console.log(age);
} catch (error) {
    console.log("11. Outside function:", error.name, "because age is local");
}
let course = "JavaScript";
function displayCourse() {
    console.log("11. Course inside function:", course);
}
displayCourse();

//Q 12
function analyzeStudent(name, m1, m2, m3) {
    let total = m1 + m2 + m3;
    let average = total / 3;
    return `${name} scored total ${total} with average ${average}`;
}
console.log("12.", analyzeStudent("Asha", 80, 90, 85));
console.log("12.", analyzeStudent("Ravi", 60, 70, 80));

// Q13
function studentReport(name, m1, m2, m3) {
    function total() {
        return m1 + m2 + m3;
    }
    return `${name} total marks: ${total()}`;
}
console.log("13.", studentReport("Meera", 75, 80, 90));

// Q14
function generateReport(name, m1, m2, m3) {
    let total = m1 + m2 + m3;
    let average = total / 3;
    let result = average >= 40 ? "Pass" : "Fail";
    return `Student: ${name}\nTotal: ${total}\nAverage: ${average}\nResult: ${result}`;
}
console.log("14. Report 1\n" + generateReport("Asha", 80, 75, 85));
console.log("14. Report 2\n" + generateReport("Ravi", 30, 35, 40));

// Q15
function sumOfThree(a, b, c) {
    return a + b + c;
}
function averageOfTwo(x, y) {
    return (x + y) / 2;
}
function maxOfTwo(a, b) {
    return a > b ? a : b;
}
function fullName(first, last) {
    return first + " " + last;
}
console.log("15. Sum:", sumOfThree(10, 20, 30));
console.log("15. Average:", averageOfTwo(80, 90));
console.log("15. Maximum:", maxOfTwo(15, 25));
console.log("15. Full name:", fullName("Asha", "Patel"));

// Q16
const calculateGrade = function (percentage) {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B";
    if (percentage >= 60) return "C";
    if (percentage >= 40) return "D";
    return "F";
};
console.log("16. 95:", calculateGrade(95));
console.log("16. 82:", calculateGrade(82));
console.log("16. 67:", calculateGrade(67));
console.log("16. 45:", calculateGrade(45));
console.log("16. 32:", calculateGrade(32));

// Q17
function calculateFinalPrice(price, discountPercent) {
    return price - (price * discountPercent / 100);
}
console.log("17. Final price 1:", calculateFinalPrice(2500, 15));
console.log("17. Final price 2:", calculateFinalPrice(1200, 10));

// Q18
const celsiusToFahrenheit = function (c) {
    return (c * 9 / 5) + 32;
};
const fahrenheitToCelsius = function (f) {
    return (f - 32) * 5 / 9;
};
console.log("18. 0 C in F:", celsiusToFahrenheit(0));
console.log("18. 25 C in F:", celsiusToFahrenheit(25));
console.log("18. 32 F in C:", fahrenheitToCelsius(32));
console.log("18. 212 F in C:", fahrenheitToCelsius(212));

// Q19
function priceWithTax(price) {
    function tax() {
        return price * 0.05;
    }
    return price + tax();
}
console.log("19. Price with tax:", priceWithTax(100));

// Q20
function processStudent(name, m1, m2, m3) {
    function calculateMarks() {
        let total = m1 + m2 + m3;
        let average = total / 3;
        return { total, average };
    }
    let marks = calculateMarks();
    let result = marks.average >= 40 ? "Pass" : "Fail";
    return `Student: ${name}\nTotal: ${marks.total}\nAverage: ${marks.average}\nResult: ${result}`;
}
function compareAverages(avg1, avg2) {
    if (avg1 > avg2) return "First average is higher";
    if (avg2 > avg1) return "Second average is higher";
    return "Both averages are equal";
}
console.log("20. Report 1\n" + processStudent("Asha", 80, 90, 85));
console.log("20. Report 2\n" + processStudent("Ravi", 35, 40, 39));
console.log("20. Report 3\n" + processStudent("Meera", 70, 75, 80));
console.log("20. Asha vs Meera:", compareAverages(85, 75));
console.log("20. Equal averages:", compareAverages(75, 75));

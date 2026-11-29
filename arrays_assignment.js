function heading(number) {
    console.log("\nQ" + number);
}

// Q1
function q1() {
    heading(1);
    var numbers = [10, 20, 30, 40];
    console.log("An array stores multiple values in one variable.");
    console.log("Position of a value: index");
    console.log("First index: 0");
    console.log("Value at index 2:", numbers[2]);
    console.log("Index of 40:", numbers.indexOf(40));
}
q1();

// Q2
function q2() {
    heading(2);
    var students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];
    var marks = new Array(85, 90, 78);
    console.log("Two ways: array literal [] and Array constructor.");
    console.log("Recommended: array literal []");
    console.log(students);
    console.log(marks);
    console.log("Constructor keyword: new");
}
q2();

// Q3
function q3() {
    heading(3);
    var students = ["Jenil", "Mahir", "Priyesha"];
    var colors = ["Red", "Blue", "Green"];
    console.log("Access with square brackets and an index.");
    console.log(students[0]);
    console.log(students[2]);
    console.log(students[10]);
    console.log(colors[0]);
}
q3();

// Q4
function q4() {
    heading(4);
    var marks = [80, 75, 90];
    marks[1] = 95;
    console.log(marks);
    console.log("Use array[index] = value; no update() method is needed.");
    marks[6] = 50;
    console.log("Higher index:", marks);
    console.log("Length:", marks.length);
}
q4();

// Q5
function q5() {
    heading(5);
    var arr = [1, 2, 3, 4];
    console.log("Property: length");
    console.log(arr.length);
    console.log([].length);
    console.log("length helps a loop stop at the end of an array.");
    console.log("It is a property, so no parentheses are needed.");
}
q5();

// Q6
function q6() {
    heading(6);
    var students = ["Jenil", "Mahir", "Priyesha"];
    console.log("The notes use for and while loops.");
    console.log("A for loop usually checks i < students.length.");
    console.log("In a while loop, i++ goes after reading the element.");
    for (var i = 0; i < students.length; i++) {
        console.log(students[i]);
    }
    console.log("Using <= also reads one extra index:", students[students.length]);
    var subject = ["Math", "Science", "English"];
    for (var item of subject) {
        console.log(item);
    }
    console.log("for...of gives the values without managing an index.");
    console.log("The given colors line has a SyntaxError: one ) is missing.");
    console.log("After fixing that, indexOf(color) is still not defined.");
}
q6();

// Q7
function q7() {
    heading(7);
    let nums = [1, 2, 3];
    nums.push(4);
    console.log("After push:", nums);
    nums.unshift(0);
    console.log("After unshift:", nums);
    console.log("push adds at the end; unshift adds at the start.");
    console.log("Both change the original array: true");
}
q7();

// Q8
function q8() {
    heading(8);
    let nums = [100, 200, 300, 400, 500];
    let last = nums.pop();
    console.log("pop removed:", last, "Array:", nums);
    let first = nums.shift();
    console.log("shift removed:", first, "Array:", nums);
    console.log("Both methods return the removed value.");
}
q8();

// Q9
function q9() {
    heading(9);
    const names = ["Jenil", "Mahir", "Arjun"];
    const students = ["Jenil", "Mahir", "Priyesha"];
    console.log("indexOf returns the matching index or -1 if not found.");
    console.log(names.indexOf("Mahir"));
    console.log(names.indexOf("Krishna"));
    console.log(students.indexOf("Priyesha"));
}
q9();

// Q10
function q10() {
    heading(10);
    const data = [100, "Hello", true, null];
    console.log("Mixed types are allowed: true");
    for (let i = 0; i < data.length; i++) {
        console.log(data[i], typeof data[i]);
    }
    console.log("typeof data[0]:", typeof data[0]);
    console.log("typeof data[2]:", typeof data[2]);
}
q10();

// Q11
function q11() {
    heading(11);
    const matrix4x2 = [[1, 2], [3, 4], [5, 6], [7, 8]];
    let secondColumn = [];
    for (let i = 0; i < matrix4x2.length; i++) {
        secondColumn.push(matrix4x2[i][1]);
    }
    console.log("1:", secondColumn.join(" "));

    const marks = [[85, 90, 78], [70, 75, 80], [88, 82, 95], [60, 65, 70]];
    console.log("2:", marks[2].join(" "));

    const matrix3x4 = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]];
    let count = 0;
    for (let i = 0; i < matrix3x4.length; i++) {
        count += matrix3x4[i].length;
    }
    console.log("3:", count);

    const matrix3x3 = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
    matrix3x3[1][1] = 0;
    console.log("4:", matrix3x3);
    console.log("5:", matrix3x3[0][matrix3x3[0].length - 1]);
}
q11();

// Q12
function q12() {
    heading(12);
    const marks = [[85, 90, 92], [70, 75, 80], [88, 82, 89]];
    for (let i = 0; i < marks.length; i++) {
        const studentMarks = marks[i];
        const total = studentMarks[0] + studentMarks[1] + studentMarks[2];
        const avg = total / 3;
        console.log("Student " + (i + 1) + " average: " + avg);
    }
    console.log("marks[i] is one student's array of marks.");
    console.log("marks.length adjusts the loop if students are added or removed.");
    const twoMarks = [70, 80];
    console.log("With only two marks:", (twoMarks[0] + twoMarks[1] + twoMarks[2]) / 3);
}
q12();

// Q13
function q13() {
    heading(13);
    const arr = [10, 20, 30];
    console.log(arr[3]);
    arr[arr.length] = 10;
    console.log("Adding at arr.length is valid:", arr);
    let add = [10, 20, 30];
    add.push(40);
    console.log("Add 40 at the end:", add);
    let replace = [10, 20, 30];
    replace[2] = 40;
    console.log("Replace 30 with 40:", replace);
    let sparse = [1, 2];
    sparse[5] = 6;
    console.log("Sparse array:", sparse);
    console.log("A sparse array has empty positions between stored values.");
    console.log("Invalid index throws an error: false");
    console.log("Arrays use numbered positions; objects usually use named keys.");
}
q13();

// Q14
function q14() {
    heading(14);
    const numbers = [12, 7, 18, 25, 4, 9, 30];
    let evens = [];
    for (let number of numbers) {
        if (number % 2 === 0) evens.push(number);
    }
    console.log("1:", evens.join(" "));

    const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];
    let reverseCities = [];
    for (let i = cities.length - 1; i >= 0; i--) reverseCities.push(cities[i]);
    console.log("2:", reverseCities.join(" "));

    const scores = [12, 45, 7, 89, 23];
    let largest = -Infinity;
    let second = -Infinity;
    for (let score of scores) {
        if (score > largest) {
            second = largest;
            largest = score;
        } else if (score > second && score !== largest) {
            second = score;
        }
    }
    console.log("3:", second);

    const colors = ["Red", "Blue", "Green", "Yellow"];
    colors.push("Purple");
    colors.unshift("Black");
    console.log("4:", colors);

    const matrix1 = [[10, 20, 30], [40, 50, 60]];
    let sum = 0;
    for (let row of matrix1) {
        for (let value of row) sum += value;
    }
    console.log("5:", sum);

    const marks = [45, 67, 89, 32, 76, 91, 54];
    let count = 0;
    for (let mark of marks) {
        if (mark > 50) count++;
    }
    console.log("6:", count);

    const matrix2 = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
    let diagonal = [];
    for (let i = 0; i < matrix2.length; i++) diagonal.push(matrix2[i][i]);
    console.log("7:", diagonal.join(" "));
}
q14();

// Q15
function q15() {
    heading(15);
    console.log("1: d) 20");
    console.log("2: c) arr.unshift(5)");
    console.log("3: c) -1");
    console.log("4: c) Arrays can store mixed data types");
    console.log("5: b) [1, 2, 4]");
    console.log("6: d) 60");
    console.log("7: b) string");
}
q15();

// Q16A
function q16a() {
    heading("16A");
    const cart = [
        ["Laptop", 45000, 1],
        ["Mouse", 800, 2],
        ["Keyboard", 1500, 1],
        ["Headphones", 2500, 1]
    ];
    let grandTotal = 0;
    for (let i = 0; i < cart.length; i++) {
        let itemTotal = cart[i][1] * cart[i][2];
        grandTotal += itemTotal;
        console.log("Product:", cart[i][0]);
        console.log("Price:", cart[i][1]);
        console.log("Quantity:", cart[i][2]);
        console.log("Item Total:", itemTotal);
        console.log();
    }
    let discount = grandTotal > 50000 ? grandTotal * 0.10 : 0;
    console.log("Grand Total:", grandTotal);
    console.log("Discount:", discount);
    console.log("Final Payable:", grandTotal - discount);
}
q16a();

// Q16B
function q16b() {
    heading("16B");
    const attendance = [
        ["Jenil", ["P", "P", "A", "P", "P"]],
        ["Mahir", ["P", "A", "P", "P", "A"]],
        ["Yashvi", ["P", "P", "P", "P", "P"]],
        ["Arjun", ["A", "A", "P", "P", "A"]]
    ];
    let topStudent = "";
    let highest = -1;
    for (let i = 0; i < attendance.length; i++) {
        let name = attendance[i][0];
        let days = attendance[i][1];
        let present = 0;
        for (let j = 0; j < days.length; j++) {
            if (days[j] === "P") present++;
        }
        let absent = days.length - present;
        let percentage = (present / days.length) * 100;
        let status = percentage >= 75 ? "Good" : "Low Attendance";
        if (percentage > highest) {
            highest = percentage;
            topStudent = name;
        }
        console.log("Name:", name);
        console.log("Present:", present);
        console.log("Absent:", absent);
        console.log("Attendance:", percentage + "%");
        console.log("Status:", status);
        console.log();
    }
    console.log("Highest Attendance:", topStudent);
}
q16b();

// Q16C
function q16c() {
    heading("16C");
    const movies = [
        ["Inception", [9, 8, 9, 10, 8]],
        ["Avatar", [7, 8, 7, 6, 8]],
        ["Interstellar", [10, 9, 9, 10, 9]],
        ["Joker", [8, 7, 8, 9, 8]]
    ];
    let topMovie = "";
    let highest = -1;
    for (let i = 0; i < movies.length; i++) {
        let name = movies[i][0];
        let ratings = movies[i][1];
        let total = 0;
        for (let j = 0; j < ratings.length; j++) total += ratings[j];
        let average = total / ratings.length;
        let verdict;
        if (average >= 9) verdict = "Excellent";
        else if (average >= 7) verdict = "Good";
        else verdict = "Average";
        if (average > highest) {
            highest = average;
            topMovie = name;
        }
        console.log("Movie:", name);
        console.log("Ratings:", ratings.join(" "));
        console.log("Average Rating:", average);
        console.log("Verdict:", verdict);
        console.log();
    }
    console.log("Highest Rated Movie:", topMovie);
}
q16c();

// Q16D
function q16d() {
    heading("16D");
    const temperatures = [
        ["Monday", 32],
        ["Tuesday", 35],
        ["Wednesday", 30],
        ["Thursday", 28],
        ["Friday", 33],
        ["Saturday", 36],
        ["Sunday", 31]
    ];
    let highest = temperatures[0];
    let lowest = temperatures[0];
    let total = 0;
    for (let i = 0; i < temperatures.length; i++) {
        let day = temperatures[i][0];
        let temp = temperatures[i][1];
        console.log(day + ": " + temp + "°C");
        if (temp > highest[1]) highest = temperatures[i];
        if (temp < lowest[1]) lowest = temperatures[i];
        if (temp >= 35) console.log("Heat Alert on " + day);
        total += temp;
    }
    console.log("Highest:", highest[1] + "°C", "on", highest[0]);
    console.log("Lowest:", lowest[1] + "°C", "on", lowest[0]);
    console.log("Average:", (total / temperatures.length).toFixed(2) + "°C");
}
q16d();

// Q17.1
function q17_1() {
    heading("17.1");
    var matrix = [
        [10, 20, 30, 40],
        [50, 60, 70, 80],
        [90, 11, 22, 33]
    ];
    console.log(matrix[0].join(" "));
}
q17_1();

// Q17.2
function q17_2() {
    heading("17.2");
    var matrix = [
        [10, 20, 30],
        [40, 50, 60],
        [70, 80, 90],
        [11, 22, 33]
    ];
    let result = [];
    for (let i = 0; i < matrix.length; i++) result.push(matrix[i][1]);
    console.log(result.join(" "));
}
q17_2();

// Q17.3
function q17_3() {
    heading("17.3");
    var matrix = [
        [10, 20, 30, 40],
        [50, 60, 70, 80],
        [90, 11, 22, 33],
        [44, 55, 66, 77]
    ];
    let result = [];
    for (let i = 0; i < matrix.length; i++) result.push(matrix[i][i]);
    console.log(result.join(" "));
}
q17_3();

// Q17.4
function q17_4() {
    heading("17.4");
    var matrix = [
        [10, 20, 30, 40],
        [50, 60, 70, 80],
        [90, 11, 22, 33],
        [44, 55, 66, 77]
    ];
    let result = [];
    for (let i = 0; i < matrix.length; i++) {
        result.push(matrix[i][matrix.length - 1 - i]);
    }
    console.log(result.join(" "));
}
q17_4();

// Q17.5
function q17_5() {
    heading("17.5");
    var matrix = [
        [10, 20, 30, 40],
        [50, 60, 70, 80],
        [90, 11, 22, 33]
    ];
    console.log(matrix[matrix.length - 1].join(" "));
}
q17_5();

// Q17.6
function q17_6() {
    heading("17.6");
    var matrix = [
        [10, 20, 30],
        [40, 50, 60],
        [70, 80, 90],
        [11, 22, 33]
    ];
    let result = [];
    for (let i = 0; i < matrix.length; i++) result.push(matrix[i][0]);
    console.log(result.join(" "));
}
q17_6();

// Q17.7
function q17_7() {
    heading("17.7");
    var matrix = [
        [10, 20, 30],
        [40, 50, 60],
        [70, 80, 90]
    ];
    let result = [];
    for (let j = 0; j < matrix[0].length; j++) result.push(matrix[0][j]);
    for (let i = 1; i < matrix.length; i++) result.push(matrix[i][2]);
    for (let j = 1; j >= 0; j--) result.push(matrix[2][j]);
    for (let i = matrix.length - 2; i > 0; i--) result.push(matrix[i][0]);
    console.log(result.join(" "));
}
q17_7();

// Q17.8
function q17_8() {
    heading("17.8");
    var matrix = [
        [10, 20, 30],
        [40, 50, 60],
        [70, 80, 90]
    ];
    let result = [];
    for (let i = 0; i < matrix.length; i++) {
        for (let j = matrix[i].length - 1; j >= 0; j--) result.push(matrix[i][j]);
    }
    console.log(result.join(" "));
}
q17_8();

// Q17.9
function q17_9() {
    heading("17.9");
    var matrix = [
        [10, 20, 30],
        [40, 50, 60],
        [70, 80, 90]
    ];
    let result = [];
    for (let j = 0; j < matrix[0].length; j++) {
        for (let i = 0; i < matrix.length; i++) result.push(matrix[i][j]);
    }
    console.log(result.join(" "));
}
q17_9();

// Q17.10
function q17_10() {
    heading("17.10");
    var matrix = [
        [10, 20, 30],
        [40, 50, 60],
        [70, 80, 90]
    ];
    let result = [];
    let top = 0;
    let bottom = matrix.length - 1;
    let left = 0;
    let right = matrix[0].length - 1;
    while (top <= bottom && left <= right) {
        for (let j = left; j <= right; j++) result.push(matrix[top][j]);
        top++;
        for (let i = top; i <= bottom; i++) result.push(matrix[i][right]);
        right--;
        if (top <= bottom) {
            for (let j = right; j >= left; j--) result.push(matrix[bottom][j]);
            bottom--;
        }
        if (left <= right) {
            for (let i = bottom; i >= top; i--) result.push(matrix[i][left]);
            left++;
        }
    }
    console.log(result.join(" "));
}
q17_10();

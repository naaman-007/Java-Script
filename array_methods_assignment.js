function heading(number) {
    console.log("\nQ" + number);
}

// Q1
function q1() {
    heading(1);
    let colors = ["Red", "Blue", "Green"];
    colors.push("Yellow", "Purple");
    console.log("1:", colors);
    let numbers = [];
    numbers.push(5);
    numbers.push(10);
    numbers.push(15);
    console.log("2:", numbers);
    let items = ["Pen", "Book"];
    items.push("Eraser", "Scale");
    console.log("3:", items);
    console.log("4: At the end of the array.");
    console.log("5: Yes, push changes the original array.");
}
q1();

// Q2
function q2() {
    heading(2);
    let numbers = [10, 20, 30, 40, 50];
    let last1 = numbers.pop();
    let last2 = numbers.pop();
    console.log("1:", numbers, "Removed:", last1, last2);
    let colors = ["Red", "Blue", "Green"];
    let removedColor = colors.pop();
    console.log("2:", colors, "Removed:", removedColor);
    let values = [100, 200, 300, 400];
    let removedValue = values.pop();
    console.log("3:", removedValue, values);
    console.log("4: pop returns the removed last element.");
    console.log("5:", [].pop());
}
q2();

// Q3
function q3() {
    heading(3);
    let subjects = ["CSS", "JavaScript"];
    subjects.unshift("HTML");
    console.log("1:", subjects);
    let numbers = [20, 30];
    numbers.unshift(5, 10);
    console.log("2:", numbers);
    let cities = [];
    cities.unshift("Ahmedabad");
    cities.unshift("Surat");
    cities.unshift("Rajkot");
    console.log("3:", cities);
    console.log("4: At the beginning of the array.");
    console.log("5: Yes, one unshift call can add multiple elements.");
}
q3();

// Q4
function q4() {
    heading(4);
    let cities = ["Surat", "Rajkot", "Vadodara", "Ahmedabad"];
    let removedCity = cities.shift();
    console.log("1:", cities, "Removed:", removedCity);
    let numbers = [10, 20, 30, 40];
    let first1 = numbers.shift();
    let first2 = numbers.shift();
    console.log("2:", numbers, "Removed:", first1, first2);
    let fruits = ["Apple", "Banana", "Mango"];
    let removedFruit = fruits.shift();
    console.log("3:", removedFruit, fruits);
    console.log("4: shift removes from the start; pop removes from the end.");
    console.log("5: shift returns the removed first element.");
}
q4();

// Q5
function q5() {
    heading(5);
    let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Guava"];
    console.log("1:", fruits.indexOf("Mango"), fruits.indexOf("Papaya"));
    let letters = ["A", "B", "C", "B", "D"];
    console.log("2:", letters.indexOf("B"));
    let students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];
    console.log("3:", students.indexOf("Priyesha"));
    console.log("4: -1");
    console.log("5: The index of the first occurrence.");
}
q5();

// Q6
function q6() {
    heading(6);
    let names = ["Jenil", "Mahir", "Jenil", "Yashvi", "Jenil"];
    console.log("1:", names.lastIndexOf("Jenil"));
    let letters = ["X", "Y", "Z", "Y", "X"];
    console.log("2:", letters.lastIndexOf("Y"), letters.lastIndexOf("X"));
    let numbers = [5, 10, 15, 10, 20];
    console.log("3:", numbers.lastIndexOf(10));
    console.log("4: indexOf finds the first match; lastIndexOf finds the last.");
    console.log("5: Use lastIndexOf when you need the last matching position.");
}
q6();

// Q7
function q7() {
    heading(7);
    let friends = ["Jenil", "Mahir", "Yashvi"];
    console.log("1:", friends.includes("Mahir") ? "Mahir is present" : "Mahir is not present");
    let numbers = [11, 22, 33, 44];
    console.log("2:", numbers.includes(33), numbers.includes(55));
    let subjects = ["Math", "Science", "English", "History"];
    console.log("3:", subjects.includes("Science"), subjects.includes("Art"));
    console.log("4: includes returns true or false.");
    console.log("5: Yes, it works with both numbers and strings.");
}
q7();

// Q8
function q8() {
    heading(8);
    let numbers = [1, 2, 3, 4, 5];
    console.log("1 before:", numbers);
    numbers.reverse();
    console.log("1 after:", numbers);
    let letters = ["A", "B", "C", "D"];
    letters.reverse();
    console.log("2:", letters);
    let cities = ["Surat", "Rajkot", "Vadodara", "Ahmedabad"];
    cities.reverse();
    console.log("3:", cities);
    console.log("4: reverse changes the original array.");
    console.log("5: In-place means the same array is changed.");
}
q8();

// Q9
function q9() {
    heading(9);
    let students = ["Yashvi", "Jenil", "Mahir", "Arjun", "Priyesha"];
    students.sort();
    console.log("1:", students);
    let animals = ["Dog", "Cat", "Elephant", "Ant"];
    animals.sort();
    console.log("2:", animals);
    let numbers = [40, 100, 5, 25];
    numbers.sort();
    console.log("3:", numbers);
    console.log("4: Without a comparison function, sort compares numbers as strings.");
    console.log("5: Yes, sort changes the original array.");
}
q9();

// Q10
function q10() {
    heading(10);
    let languages = ["JavaScript", "Python", "Java", "C++"];
    console.log("1:", languages.join(" | "));
    let web = ["HTML", "CSS", "JavaScript"];
    console.log("2:", web.join(" - "));
    let subjects = ["Math", "Science", "English"];
    console.log("3:", subjects.join(" / "));
    console.log("4:", subjects.join());
    console.log("5: join returns a string.");
}
q10();

// Q11
function q11() {
    heading(11);
    let first = [1, 2, 3];
    let second = [4, 5, 6];
    let combined = first.concat(second);
    console.log("1 new:", combined, "Originals:", first, second);
    let arr1 = [1, 2];
    let arr2 = [3, 4];
    console.log("2:", arr1.concat(arr2));
    let a = [10];
    let b = [20];
    let c = [30];
    console.log("3:", a.concat(b, c));
    console.log("4: No, concat does not change the original arrays.");
    console.log("5: Yes, concat can combine more than two arrays.");
}
q11();

// Q12
function q12() {
    heading(12);
    let numbers = [5, 10, 15, 20, 25, 30];
    console.log("1:", numbers.slice(2, 5));
    let values = [10, 20, 30, 40, 50];
    let part = values.slice(1, 4);
    console.log("2 new:", part, "Original:", values);
    let six = [1, 2, 3, 4, 5, 6];
    console.log("3:", six.slice(0, 3));
    console.log("4: No, slice does not change the original array.");
    console.log("5:", six.slice(2));
}
q12();

// Q13
function q13() {
    heading(13);
    let students = ["Jenil", "Mahir", "Arjun"];
    students.splice(1, 0, "Krishna");
    console.log("1:", students);
    let numbers = [10, 20, 30, 40, 50];
    numbers.splice(1, 2, 25);
    console.log("2:", numbers);
    let values = [100, 200, 300];
    values.splice(1, 1, 250);
    console.log("3:", values);
    console.log("4: slice copies a part; splice adds, removes, or replaces elements.");
    console.log("5: Yes, splice changes the original array.");
}
q13();

// Q14
function q14() {
    heading(14);
    let movies = ["Inception", "Avatar", "Interstellar", "Joker"];
    console.log("1:", movies.toString());
    let numbers = [1, 2, 3, 4];
    console.log("2:", numbers.toString());
    let subjects = ["Math", "Science", "English"];
    console.log("3:", subjects.toString());
    console.log("4: join lets you choose a separator; toString uses commas.");
    console.log("5: A comma.");
}
q14();

// Q15
function q15() {
    heading(15);
    let numbers = [1, 2, 3, 4, 5, 6];
    numbers.fill(10);
    console.log("1:", numbers);
    let values = [1, 2, 3, 4, 5];
    values.fill(0);
    console.log("2:", values);
    let words = ["A", "B", "C", "D"];
    words.fill("Hello");
    console.log("3:", words);
    console.log("4: Yes, fill changes the original array.");
    let part = [1, 2, 3, 4, 5];
    part.fill(0, 1, 4);
    console.log("5:", part);
}
q15();

// Q1
function q1() {
    heading(1);
    var city = "Surat";
    function display() {
        var country = "India";
        console.log(city);
        console.log(country);
    }
    display();
}
q1();

// Q2
function q2() {
    heading(2);
    var price = 500;
    function calculate() {
        var tax = 50;
        console.log(price + tax);
    }
    calculate();
    console.log(price);
}
q2();

// Q3
function q3() {
    heading(3);
    var college = "ABC College";
    function student() {
        var name = "Rahul";
        var age = 20;
    }
    function teacher() {
        var subject = "JavaScript";
    }
    console.log("college: outer scope; name and age: student; subject: teacher");
}
q3();

// Q4
function q4() {
    heading(4);
    function first() {
        var number = 100;
    }
    function second() {
        console.log(number);
    }
    first();
    try { second(); } catch (error) { console.log(error.name + ": number is not defined"); }
}
q4();

// Q5
function q5() {
    heading(5);
    var city = "Surat";
    function showCity() {
        var country = "India";
        console.log(city);
        console.log(country);
    }
    showCity();
    console.log(city);
}
q5();

// Q6
function q6() {
    heading(6);
    var game = "Cricket";
    function play() {
        console.log("I like " + game);
    }
    play();
    console.log(game);
}
q6();

// Q7
function q7() {
    heading(7);
    var language = "English";
    function showLanguage() { console.log(language); }
    function changeLanguage() { language = "Gujarati"; }
    showLanguage();
    changeLanguage();
    showLanguage();
    console.log(language);
}
q7();

// Q8
function q8() {
    heading(8);
    function displayMarks() { console.log(marks); }
    var marks = 75;
    displayMarks();
}
q8();

// Q9
function q9() {
    heading(9);
    var color = "Red";
    function showColor() {
        var message = "Favorite color: ";
        console.log(message + color);
    }
    showColor();
    console.log(color);
    try { console.log(message); } catch (error) { console.log(error.name + ": message is not defined"); }
}
q9();

// Q10
function q10() {
    heading(10);
    var school = "Sunrise School";
    function showSchool() { console.log(school); }
    function updateSchool() { school = "Green Valley School"; }
    showSchool();
    updateSchool();
    showSchool();
    console.log("Final:", school);
}
q10();

// Q11
function q11() {
    heading(11);
    function calculateTotal() {
        var first = 100;
        var second = 200;
        console.log(first + second);
    }
    calculateTotal();
    try { console.log(first); } catch (error) { console.log(error.name + ": first is not defined"); }
}
q11();

// Q12
function q12() {
    heading(12);
    function employee() { var salary = 30000; }
    employee();
    try { console.log(salary); } catch (error) { console.log(error.name + ": salary is not defined"); }
}
q12();

// Q13
function q13() {
    heading(13);
    var number = 15;
    function test() {
        var number = 25;
        console.log(number);
    }
    test();
    console.log(number);
}
q13();

// Q14
function q14() {
    heading(14);
    function calculate() {
        var result = 40;
        result = result + 10;
        console.log(result);
    }
    calculate();
    calculate();
}
q14();

// Q15
function q15() {
    heading(15);
    function calculateArea() {
        var length = 8;
        var width = 4;
        console.log("Area:", length * width);
    }
    calculateArea();
}
q15();

// Q16
function q16() {
    heading(16);
    if (10 > 5) {
        var result = "Success";
    }
    console.log(result);
}
q16();

// Q17
function q17() {
    heading(17);
    var number = 1;
    if (true) { var number = 2; }
    console.log(number);
}
q17();

// Q18
function q18() {
    heading(18);
    var message = "Start";
    { var message = "End"; }
    console.log(message);
}
q18();

// Q19
function q19() {
    heading(19);
    if (false) { var result = 100; }
    console.log(result);
}
q19();

// Q20
function q20() {
    heading(20);
    if (true) { let secret = "Hidden"; }
    try { console.log(secret); } catch (error) { console.log(error.name + ": secret is not defined"); }
}
q20();

// Q21
function q21() {
    heading(21);
    for (var number = 2; number <= 6; number += 2) { console.log(number); }
    console.log("Final:", number);
}
q21();

// Q22
function q22() {
    heading(22);
    var count = 10;
    for (var count = 1; count <= 3; count++) { console.log(count); }
    console.log("Count:", count);
}
q22();

// Q23
function q23() {
    heading(23);
    var i = 5;
    while (i > 2) { console.log(i); i--; }
    console.log("After loop:", i);
}
q23();

// Q24
function q24() {
    heading(24);
    for (var item = 1; item <= 3; item++) { console.log("Item:", item); }
    console.log("Last item:", item);
}
q24();

// Q25
function q25() {
    heading(25);
    for (let step = 1; step <= 4; step++) { console.log(step); }
    try { console.log(step); } catch (error) { console.log(error.name + ": step is not defined"); }
}
q25();

// Q26
function q26() {
    heading(26);
    function calculate() {
        for (var number = 1; number <= 3; number++) { console.log(number * 10); }
        console.log("Final:", number);
    }
    calculate();
}
q26();

// Q27
function q27() {
    heading(27);
    function student() {
        for (var marks = 60; marks <= 80; marks += 10) { console.log(marks); }
        console.log(marks);
    }
    student();
    try { console.log(marks); } catch (error) { console.log(error.name + ": marks is not defined"); }
}
q27();

// Q28
function q28() {
    heading(28);
    function test() {
        var value = 5;
        while (value < 8) { console.log(value); value++; }
        console.log("Final value:", value);
    }
    test();
}
q28();

// Q29
function q29() {
    heading(29);
    function calculate() {
        for (var i = 1; i <= 2; i++) { console.log(i); }
    }
    try { console.log(i); } catch (error) { console.log(error.name + ": i is not defined"); }
}
q29();

// Q30
function q30() {
    heading(30);
    function printNumbers() {
        for (var i = 1; i <= 5; i++) { console.log(i); }
        console.log("After loop:", i);
    }
    printNumbers();
    try { console.log(i); } catch (error) { console.log(error.name + ": i is not defined"); }
}
q30();

// Q31
function q31() {
    heading(31);
    console.log(score);
    var score = 90;
    console.log(score);
}
q31();

// Q32
function q32() {
    heading(32);
    var a = 10;
    function test() {
        console.log(a);
        var a = 20;
        console.log(a);
    }
    test();
}
q32();

// Q33
function q33() {
    heading(33);
    console.log(first);
    console.log(second);
    var first = 100;
    var second = 200;
    console.log(first);
    console.log(second);
}
q33();

// Q34
function q34() {
    heading(34);
    function calculate() {
        console.log(total);
        var total = 50;
        console.log(total);
    }
    calculate();
}
q34();

// Q35
function q35() {
    heading(35);
    var price = 100;
    function showPrice() {
        console.log(price);
        var price = 500;
    }
    showPrice();
    console.log(price);
}
q35();

// Q36
function q36() {
    heading(36);
    sayHello();
    function sayHello() { console.log("Hello from CodingGita"); }
}
q36();

// Q37
function q37() {
    heading(37);
    display();
    function display() { console.log("Function is hoisted completely"); }
}
q37();

// Q38
function q38() {
    heading(38);
    try { greet(); } catch (error) { console.log(error.name + ": greet is not a function"); }
    var greet = function () { console.log("Hi"); };
}
q38();

// Q39
function q39() {
    heading(39);
    console.log(typeof myFunc);
    function myFunc() { return "I am hoisted"; }
    console.log(myFunc());
}
q39();

// Q40
function q40() {
    heading(40);
    var institute = "CodingGita";
    showInstitute();
    function showInstitute() { console.log("Welcome to " + institute); }
}
q40();

// Q41
function q41() {
    heading(41);
    var institute = "CodingGita";
    function department() {
        var dept = "CSE";
        function batch() {
            var year = 2025;
            console.log(year);
            console.log(dept);
            console.log(institute);
        }
        batch();
    }
    department();
}
q41();

// Q42
function q42() {
    heading(42);
    var globalVar = "I am global";
    function outer() {
        var outerVar = "I am outer";
        function inner() {
            console.log(globalVar);
            console.log(outerVar);
            console.log(innerVar);
        }
        inner();
    }
    try { outer(); } catch (error) { console.log(error.name + ": innerVar is not defined"); }
}
q42();

// Q43
function q43() {
    heading(43);
    var a = 1;
    function level1() {
        var b = 2;
        function level2() {
            var c = 3;
            function deep() { console.log(a, b, c); }
            deep();
        }
        level2();
    }
    level1();
}
q43();

// Q44
function q44() {
    heading(44);
    var x = "global";
    function first() {
        var x = "first";
        function second() { console.log(x); }
        second();
    }
    first();
    console.log(x);
}
q44();

// Q45
function q45() {
    heading(45);
    var school = "CodingGita";
    function outer() {
        var course = "JavaScript";
        function middle() {
            var batch = "Semester 1";
            function inner() {
                var student = "Asha";
                console.log(student);
                console.log(batch);
                console.log(course);
                console.log(school);
            }
            inner();
        }
        middle();
    }
    outer();
}
q45();

// Q46
function q46() {
    heading(46);
    var score = 50;
    function test() {
        var score = 90;
        console.log(score);
    }
    test();
    console.log(score);
}
q46();

// Q47
function q47() {
    heading(47);
    var name = "Global Name";
    function show() {
        var name = "Local Name";
        console.log(name);
    }
    show();
    console.log(name);
}
q47();

// Q48
function q48() {
    heading(48);
    var value = 10;
    function update() {
        value = 20;
        console.log(value);
    }
    update();
    console.log(value);
}
q48();

// Q49
function q49() {
    heading(49);
    var color = "Blue";
    function changeColor() {
        var color = "Red";
        console.log("Inside:", color);
    }
    changeColor();
    console.log("Outside:", color);
}
q49();

// Q50
function q50() {
    heading(50);
    var marks = 70;
    function showMarks() {
        var marks = 95;
        console.log("Inside:", marks);
    }
    showMarks();
    console.log("Outside:", marks);
}
q50();

// Q51
function q51() {
    heading(51);
    function outer() {
        var teacher = "Kartik Sir";
        function inner() {
            var student = "Jenil";
            console.log(student);
            console.log(teacher);
        }
        inner();
    }
    outer();
}
q51();

// Q52
function q52() {
    heading(52);
    function parent() {
        var a = "Parent";
        function child() {
            var b = "Child";
            function grandchild() {
                var c = "Grandchild";
                console.log(a);
                console.log(b);
                console.log(c);
            }
            grandchild();
        }
        child();
    }
    parent();
}
q52();

// Q53
function q53() {
    heading(53);
    function outer() {
        var secret = "Hidden";
        function inner() { console.log(secret); }
    }
    try { inner(); } catch (error) { console.log(error.name + ": inner is not defined"); }
}
q53();

// Q54
function q54() {
    heading(54);
    function createMessage() {
        var greeting = "Hello";
        function show() { console.log(greeting + " students"); }
        return show;
    }
    var messageFunc = createMessage();
    messageFunc();
}
q54();

// Q55
function q55() {
    heading(55);
    function studentInfo() {
        var name = "Asha";
        var course = "JavaScript";
        function display() {
            console.log("Name:", name);
            console.log("Course:", course);
        }
        display();
    }
    studentInfo();
}
q55();

// Q56
function q56() {
    heading(56);
    function test() { x = 100; }
    test();
    console.log(x);
}
q56();

// Q57
function q57() {
    heading(57);
    if (true) { var x = 20; }
    console.log(x);
}
q57();

// Q58
function q58() {
    heading(58);
    console.log(a);
    var a = 10;
}
q58();

// Q59
function q59() {
    heading(59);
    var x = 10;
    var x = 20;
    console.log(x);
}
q59();

// Q60
function q60() {
    heading(60);
    function calculate() {
        var total = 0;
        for (var i = 1; i <= 5; i++) { total = total + i; }
        console.log(total);
    }
    calculate();
    try { console.log(total); } catch (error) { console.log(error.name + ": total is not defined"); }
}
q60();

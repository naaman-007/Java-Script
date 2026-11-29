function heading(number) {
    console.log("\nQ" + number);
}

// Q1
function q1() {
    heading(1);
    let book = { title: "The Alchemist", author: "Paulo Coelho", pages: 208 };
    console.log("1:", book);
    let item = { name: "Pen", price: 10, available: true };
    console.log("2:", item);
    let person = {
        name: "Rahul",
        age: 20,
        isStudent: true,
        hobbies: ["Reading", "Cricket"],
        address: { city: "Delhi" }
    };
    console.log("3:", person);
    let employee = {
        name: "Asha",
        age: 25,
        active: true,
        skills: ["JavaScript", "HTML"],
        address: { city: "Surat" },
        greet() { return "Hello, I am " + this.name; }
    };
    console.log("4:", employee.greet(), employee);
    let student = {
        name: "Jenil",
        greet() { return "Hello, my name is " + this.name; }
    };
    console.log("5:", student.greet());
}
q1();

// Q2
function q2() {
    heading(2);
    let person = { name: "Rahul", age: 20, city: "Delhi" };
    console.log("1:", person);
    let product = { name: "Laptop", price: 45000, available: true };
    console.log("2:", product);
    console.log("3: An object keeps related values together and makes them easier to use.");
    let student = { name: "Mahir", age: 19, course: "JavaScript" };
    let book = { title: "Wings of Fire", author: "A. P. J. Abdul Kalam", pages: 180 };
    console.log("4:", student, book);
    let car = { brand: "Tata", model: "Nexon", year: 2024, color: "White", price: 900000 };
    console.log("5:", car);
}
q2();

// Q3
function q3() {
    heading(3);
    let student = { name: "Jenil", age: 19, marks: 85 };
    console.log("1:", student);
    let person = new Object();
    person.name = "Rahul";
    person.age = 20;
    person.city = "Delhi";
    console.log("2:", person);
    function Car(brand, model) {
        this.brand = brand;
        this.model = model;
    }
    let car1 = new Car("Tata", "Nexon");
    let car2 = new Car("Hyundai", "i20");
    console.log("3:", car1, car2);
    let employee1 = { name: "Asha", salary: 30000 };
    function Employee(name, salary) {
        this.name = name;
        this.salary = salary;
    }
    let employee2 = new Employee("Asha", 30000);
    console.log("4:", employee1, employee2);
    function Student(name, marks) {
        this.name = name;
        this.marks = marks;
    }
    let students = [
        new Student("Jenil", 85),
        new Student("Mahir", 90),
        new Student("Yashvi", 88)
    ];
    console.log("5:", students);
}
q3();

// Q4
function q4() {
    heading(4);
    let student = { name: "Jenil", age: 19 };
    console.log("1:", student.name, student.age);
    let person = { "full name": "Rahul Sharma" };
    console.log("2:", person["full name"]);
    let key = "age";
    console.log("3:", student[key]);
    let book = { title: "The Alchemist", author: "Paulo Coelho", pages: 208, year: 1988, available: true };
    console.log("4 dot:", book.title, book.author, book.pages, book.year, book.available);
    console.log("4 bracket:", book["title"], book["author"], book["pages"], book["year"], book["available"]);
    let property = "age";
    console.log("5 wrong:", student.property);
    console.log("5 correct:", student[property]);
}
q4();

// Q5
function q5() {
    heading(5);
    let book = { title: "Wings of Fire", pages: 180 };
    book.author = "A. P. J. Abdul Kalam";
    console.log("1:", book);
    book["publication year"] = 1999;
    console.log("2:", book);
    let person = {};
    person.name = "Asha";
    person.age = 20;
    person.city = "Surat";
    person.active = true;
    console.log("3:", person);
    let student = { name: "Jenil" };
    student.marks = 85;
    student["class name"] = "Semester 1";
    console.log("4:", student);
    let product = {};
    product.name = "Mouse";
    product["unit price"] = 800;
    product.available = true;
    product["stock count"] = 10;
    console.log("5:", product);
}
q5();

// Q6
function q6() {
    heading(6);
    let student = { name: "Mahir", age: 19 };
    student.age = 20;
    console.log("1:", student);
    let product = { name: "Pen", price: 10 };
    product.name = "Pencil";
    product["price"] = 5;
    console.log("2:", product);
    let book = { title: "Old Title", pages: 100 };
    console.log("3 before:", book);
    book.title = "New Title";
    book.pages = 150;
    console.log("3 after:", book);
    let item = { price: 500 };
    item.price = "Five hundred";
    console.log("4:", item, typeof item.price);
    let newName = "Yashvi";
    let newAge = 21;
    student.name = newName;
    student.age = newAge;
    console.log("5:", student);
}
q6();

// Q7
function q7() {
    heading(7);
    let student = { name: "Jenil", age: 19, marks: 85 };
    delete student.age;
    console.log("1:", student);
    console.log("2:", delete student.city);
    let product = { name: "Laptop", price: 45000, color: "Black", available: true };
    delete product.color;
    delete product.available;
    console.log("3:", product);
    let person = { name: "Rahul", age: 20 };
    if ("age" in person) delete person.age;
    console.log("4:", person);
    let book = { title: "The Alchemist", pages: 208 };
    delete book.pages;
    console.log("5:", book.pages);
    console.log("5: A deleted property gives undefined when accessed.");
}
q7();

// Q8
function q8() {
    heading(8);
    let student = { name: "Jenil", scores: [85, 90, 78] };
    console.log("1:", student);
    let person = { name: "Rahul", address: { city: "Delhi", pincode: 110001 } };
    console.log("2:", person);
    let product = {
        name: "Phone",
        colors: ["Black", "Blue"],
        manufacturer: { name: "Samsung", country: "South Korea" }
    };
    console.log("3:", product);
    let book = {
        title: "Wings of Fire",
        pages: 180,
        details() { return this.title + " has " + this.pages + " pages"; }
    };
    console.log("4:", book.details());
    let employee = {
        name: "Asha",
        age: 25,
        skills: ["JavaScript", "HTML"],
        address: { city: "Surat" },
        intro() { return this.name + " lives in " + this.address.city; }
    };
    console.log("5:", employee.intro(), employee.skills[0]);
}
q8();

// Q9
function q9() {
    heading(9);
    let message = { sayHello() { console.log("1: Hello!"); } };
    message.sayHello();
    let person = {
        name: "Rahul",
        sayName() { console.log("2: My name is " + this.name); }
    };
    person.sayName();
    let student = {
        name: "Jenil",
        marks: 85,
        getDetails() { return this.name + " scored " + this.marks; },
        hasPassed() { return this.marks >= 40; }
    };
    console.log("3:", student.getDetails());
    console.log("4:", student.hasPassed());
    let user = {
        firstName: "Asha",
        lastName: "Patel",
        age: 20,
        fullName() { return this.firstName + " " + this.lastName; },
        isAdult() { return this.age >= 18; }
    };
    console.log("5:", user.fullName(), user.isAdult());
}
q9();

// Q10
function q10() {
    heading(10);
    let student = { name: "Jenil", age: 19, marks: 85 };
    console.log("1:");
    for (let key in student) console.log(key);
    console.log("2:");
    for (let key in student) console.log(student[key]);
    console.log("3:");
    for (let key in student) console.log(key + ": " + student[key]);
    let count = 0;
    for (let key in student) count++;
    console.log("4:", count);
    console.log("5:");
    for (let key in student) {
        if (typeof student[key] === "number") console.log(key + ": " + student[key]);
    }
}
q10();

// Q11
function q11() {
    heading(11);
    let student = { name: "Jenil", address: { city: "Surat", pincode: 395003 } };
    console.log("1:", student);
    console.log("2:", student.address.city);
    let company = {
        name: "TechWorks",
        address: { city: "Ahmedabad", pincode: 380001 },
        employees: ["Asha", "Rahul", "Mahir"]
    };
    console.log("3:", company);
    console.log("4:");
    for (let key in company.address) console.log(key + ": " + company.address[key]);
    let school = { department: { classroom: { teacher: "Kartik Sir" } } };
    console.log("5:", school.department.classroom.teacher);
}
q11();

// Q12
function q12() {
    heading(12);
    let students = [
        { name: "Jenil", marks: 85 },
        { name: "Mahir", marks: 90 },
        { name: "Yashvi", marks: 88 },
        { name: "Arjun", marks: 72 },
        { name: "Priyesha", marks: 95 }
    ];
    console.log("1:", students[0].name);
    console.log("2:");
    for (let student of students) console.log(student.name, student.marks);
    let products = [
        { name: "Laptop", price: 45000 },
        { name: "Mouse", price: 800 },
        { name: "Keyboard", price: 1500 }
    ];
    console.log("3:");
    for (let product of products) console.log(product.name);
    let topStudent = students[0];
    for (let student of students) {
        if (student.marks > topStudent.marks) topStudent = student;
    }
    console.log("4:", topStudent);
    let total = 0;
    for (let student of students) total += student.marks;
    console.log("5:", total / students.length);
}
q12();

// Q13
function q13() {
    heading(13);
    let employee = { name: "Asha", age: 25, salary: 30000 };
    console.log("1:", employee);
    let marks = [85, 90, 78];
    console.log("2:", marks);
    let book = { title: "The Alchemist", author: "Paulo Coelho" };
    let books = [
        { title: "The Alchemist", author: "Paulo Coelho" },
        { title: "Wings of Fire", author: "A. P. J. Abdul Kalam" },
        { title: "Atomic Habits", author: "James Clear" }
    ];
    console.log("3 single:", book, "Three books:", books);
    console.log("4: Objects use named properties; arrays use numbered positions.");
    console.log("5: Use an array for a list of employees and an object for one employee's details.");
}
q13();

// Q14
function q14() {
    heading(14);
    let student = { name: "Jenil", age: 19, marks: 85 };
    console.log("1:", "age" in student);
    console.log("2:", Object.keys(student));
    console.log("3 values:", Object.values(student));
    console.log("3 entries:", Object.entries(student));
    let property = "city";
    console.log("4:", property in student ? student[property] : "Not found");
    console.log("5:", Object.keys(student).length);
}
q14();

// Q15
function q15() {
    heading(15);
    let student1 = {
        name: "Jenil",
        scores: [85, 90, 78],
        getTotal() {
            let total = 0;
            for (let score of this.scores) total += score;
            return total;
        }
    };
    console.log("1:", student1.getTotal());
    let student2 = {
        scores: [80, 90, 70, 100],
        getAverage() {
            let total = 0;
            for (let score of this.scores) total += score;
            return total / this.scores.length;
        }
    };
    console.log("2:", student2.getAverage());
    let student3 = {
        scores: [75, 85, 95],
        getResult() {
            let total = 0;
            for (let score of this.scores) total += score;
            return { total: total, average: total / this.scores.length };
        }
    };
    console.log("3:", student3.getResult());
    let student4 = {
        scores: [60, 92, 85],
        getHighest() {
            let highest = this.scores[0];
            for (let score of this.scores) {
                if (score > highest) highest = score;
            }
            return highest;
        }
    };
    console.log("4:", student4.getHighest());
    let student5 = {
        name: "Yashvi",
        scores: [88, 92, 89],
        getAverage() {
            let total = 0;
            for (let score of this.scores) total += score;
            return total / this.scores.length;
        },
        getGrade() {
            let average = this.getAverage();
            if (average >= 80) return "A";
            if (average >= 60) return "B";
            return "C";
        }
    };
    console.log("5:", student5.name, student5.getAverage(), student5.getGrade());
}
q15();

// Q16
function q16() {
    heading(16);
    let student = { name: "Jenil", age: 19, "full name": "Jenil Patel" };
    let key = "age";
    console.log("1 wrong:", student.key, "Correct:", student[key]);
    console.log("2:", student["full name"]);
    let book = { title: "Wings of Fire", pages: 180 };
    console.log("3:", book.title, book.pages);
    console.log("3: Use property names, not their order, to get object values.");
    let person = {
        name: "Asha",
        wrong: () => this.name,
        correct() { return this.name; }
    };
    console.log("4 wrong:", person.wrong(), "Correct:", person.correct());
    let sample = { name: "Mahir", marks: 85, "full name": "Mahir Shah" };
    let property = "marks";
    console.log("5 mistake 1:", sample.property, "Fix:", sample[property]);
    console.log("5 mistake 2: sample.full name is invalid syntax. Fix:", sample["full name"]);
    try {
        sample.marks();
    } catch (error) {
        console.log("5 mistake 3:", error.name, "Fix:", sample.marks);
    }
}
q16();

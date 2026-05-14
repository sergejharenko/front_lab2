class User {
    constructor(name, age) {
        this.name = name;
        this._age = this._validateAge(age);
    }

    _validateAge(age) {
        const num = parseInt(age);
        return (Number.isInteger(num) && num >= 1 && num <= 100) ? num : 18;
    }

    hello() {
        console.log(`Hi! My name is ${this.name}. And I am ${this._age} years old.`);
    }
}

function UserFunction(name, age) {
    this.name = name;
    let _age = this._validateAge(age);

    this._validateAge = function(age) {
        const num = parseInt(age);
        return (Number.isInteger(num) && num >= 1 && num <= 100) ? num : 18;
    };

    this.hello = function() {
        console.log(`Hi! My name is ${this.name}. And I am ${_age} years old.`);
    };
}

class AdvancedUser {
    #tel = '';
    #age = 18;

    constructor(name, age, tel = '') {
        this.name = name;
        this.age = age;
        this.tel = tel;
    }

    get age() {
        return this.#age;
    }

    set age(value) {
        const num = parseInt(value);
        if (Number.isInteger(num) && num >= 1 && num <= 100) {
            this.#age = num;
        } else {
            console.warn(`Возраст должен быть целым числом от 1 до 100. Установлено 18.`);
            this.#age = 18;
        }
    }

    get tel() {
        return this.#tel;
    }

    set tel(value) {
        const regex = /^\+7\d{10}$/;
        if (regex.test(value)) {
            this.#tel = value;
        } else {
            console.warn(`Некорректный телефон! Должен быть в формате +7xxxxxxxxxx`);
            this.#tel = '';
        }
    }

    hello() {
        console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
        if (this.tel) console.log(`My phone: ${this.tel}`);
    }
}

class Student extends AdvancedUser {
    #knowledge = 0;

    constructor(name, age, tel = '') {
        super(name, age, tel);
    }

    hello() {
        console.log(`Hi! My name is ${this.name}. I am ${this.age} years old. And I am a student!`);
    }

    learn() {
        this.#knowledge++;
        console.log(`${this.name} learned something! Knowledge level: ${this.#knowledge}`);
    }

    get knowledge() {
        return this.#knowledge;
    }
}

const originalReverse = Array.prototype.reverse;

Array.prototype.reverse = function() {
    return [...this, ...this];
};

function demoAll() {
    console.clear();
    console.log("%cЛабораторная 2-2", "color: blue; font-size: 16px; font-weight: bold");

    console.log("\n1. Class User:");
    const user1 = new User("Алексей", 25);
    user1.hello();

    console.log("\n2. User через функцию-конструктор:");
    const user2 = new UserFunction("Мария", 22);
    user2.hello();

    console.log("\n3+4. AdvancedUser с геттерами/сеттерами:");
    const user3 = new AdvancedUser("Иван", 30, "+79161234567");
    user3.hello();

    user3.age = 150;
    user3.tel = "123456";
    console.log(`Возраст после попытки установить 150: ${user3.age}`);
    console.log(`Телефон после некорректной попытки: ${user3.tel || "не установлен"}`);

    console.log("\n5. Student (наследование):");
    const student = new Student("Петр", 20, "+79265554433");
    student.hello();
    student.learn();
    student.learn();
    console.log(`Knowledge level (через getter): ${student.knowledge}`);

    try {
        student.knowledge = 999;
    } catch(e) {}
    console.log(`Knowledge после попытки изменения: ${student.knowledge}`);

    console.log("\n6. Переопределённый reverse():");
    const arr = [1, 2, 3, 4, 5];
    console.log("Оригинал:", arr);
    const newArr = arr.reverse();
    console.log("После reverse():", newArr);
    
    console.log("%cГотово! Все задания выполнены.", "color: green; font-weight: bold");
}
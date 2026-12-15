let me ={
    name: "Фирдавс",
age: 16 ,
city: "osh", 
hobby: ['футбол', "волейбол", "кибер спорт"],
school:{
    class: 11,
    name: "Шевченко №19"
}
}

for (let key in me) {
    console.log(`${key}: ${me[key]}`);
}


let car = {
    brand: "BMW",
    speed: 0,
    accelerate() {
        this.speed += 10;
    },
    brake() {
        this.speed = Math.max(0, this.speed - 10);
    },
    info() {
        console.log(this.brand, this.speed);
    }
};

car.info();
car.accelerate();
car.accelerate();
car.info();
car.brake();
car.brake();
car.brake();
car.info();


let account = {
    balance: 1000,
    deposit(sum) {
        this.balance += sum;
    },
    withdraw(sum) {
        if (sum > this.balance) {
            console.log("Недостаточно средств");
        } else {
            this.balance -= sum;
        }
    },
    show() {
        console.log(this.balance);
    }
};

account.show();
account.deposit(500);
account.withdraw(2000);
account.withdraw(300);
account.show();


let rect = {
    width: 5,
    height: 10,
    area() {
        return this.width * this.height;
    },
    perimeter() {
        return 2 * (this.width + this.height);
    }
};

console.log(rect.area());
console.log(rect.perimeter());


let hero = {
    name: "Hero",
    hp: 100,
    damage: 15,
    superUsed: false,
    hit(enemy) {
        enemy.hp -= this.damage;
    },
    superHit(enemy) {
        if (!this.superUsed) {
            enemy.hp -= this.damage * 2;
            this.superUsed = true;
        }
    }
};

let enemy = { hp: 100 };
hero.hit(enemy);
hero.superHit(enemy);
hero.superHit(enemy);
console.log(enemy.hp);


























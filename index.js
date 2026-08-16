// For Loop
for(let i=0; i<=10; i++){
    console.log(i);
}

for(let i=0; i<=10; i++){
    console.log("Hello world",i);
}

for(let i=1; i<=20; i=i+2){
    console.log(i);
}

// while loop
let j=2;
while(j<=30){
    console.log(j);
    j=j+2;
}

let name = prompt("Enter your name");
while (name.length < 3){
    name = prompt("Enter your correct name");
}
console.log(name);

// do-while loop
let count = 1;
do {
    console.log("Count is:" + count);
    count++;
} while (count <= 3);

// Table Loop Function
function tableloop(){
    let table = document.getElementById("table").value;
    for(let i=1; i<=10; i++){
        console.log(`${table} x ${i} = ${table * i}`);
    }
}

// Arrays
let usernames = ["Ali", "Zeeshan", "Ahmed", "Hassan", "Haris"];
console.log(usernames);
console.log(usernames[0]);
console.log(usernames[1]);
console.log(usernames[2]);
console.log(usernames[3]);
console.log(usernames[4]);
console.log(usernames.length);

// End
usernames.push("Adeel");
usernames.push("Ahsan");
usernames.push("Asad");

// Start
usernames.unshift("Laptop");
usernames.unshift("Mobile");

// End Remove
usernames.pop();
// Start
usernames.shift();

console.log(usernames);

const ages = [12, 13, 14, 15, 16, 17, 18, 19, 20];

for(let i=0; i<ages.length; i++){
    console.log(ages[i]);
}

ages.map((ag) => {
    console.log(ag*5);
});

let refinedAges = ages.map((ag) => {
    return ag+10;
});

let eligibleAges = ages.filter((ag) => {
    if(ag >= 18){
    return ag;
    }
});

// Arrow Functions
let greet =()=>{
    console.log("Greetings");
}
greet();

function pageStack(func1){
    func1();
}

pageStack(() => {
    console.log("This is a function inside a function");
});

// Objects
let student={
    name:"Ali",
    courses:["Maths", "English", "Urdu"],
    age:20,
    isGraduated:true,
    carInfo: {
        name: "Honda",
    },
}
console.log(student);
console.log(student.name);
student.name="Zeeshan";
student.institute="Saylani";
console.log(student.courses);
console.log(student.carInfo.name)

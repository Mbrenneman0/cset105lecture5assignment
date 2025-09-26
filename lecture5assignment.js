let people = ["Greg", "Mary", "Devon", "James"];

// 1.Using a loop, iterate through this array and console.log all of the people.

function printNames(names)
{
    for(let i = 0; i < names.length; i++)
    {
        console.log(names[i]);
    }
}

printNames(people);

// 2.Write the command to remove "Greg" from the array.

people.shift();

console.log("Remove \"Greg\":");
printNames(people);

// 3.Write the command to remove "James" from the array.

people.pop();

console.log("Remove \"James\":");
printNames(people);

// 4.Write the command to add "Matt" to the front of the array.

people.unshift("Matt");

console.log("Add \"Matt\" at the front:");
printNames(people);

// 5.Write the command to add your name to the end of the array.

people.push("Mike")

console.log("Add my Name at the end:");
printNames(people);

// 7.Write the command to make a copy of the array using slice. The copy should NOT include
// "Mary" or "Matt".

let newPeople = people.slice(2);

console.log("Copy of array using slice:");
printNames(newPeople);

// 8.Write the command that gives the indexOf where "Mary" is located.

let i = people.indexOf("Mary");

console.log(`Index of "Mary" = ${i}`);

// 9.Write the command that gives the indexOf where "Foo" is located (this should return -1).

i = people.indexOf("Foo");

console.log(`Index of "Foo" =  ${i}`);

// 10.Redefine the people variable with the value you started with. Using the splice command,

people.splice(0,1, "Greg");
people.splice(3,1,"James");

console.log("Restore original Array with splice:");
printNames(people);

// remove "Devon" from the array and add "Elizabeth" and "Artie". Your array should look like this
// when you are done ["Greg", "Mary", "Elizabeth", "Artie", "James"].

people.splice(2,1,"Elizabeth","Artie");

console.log("Remove \"Devon\" and add \"Elizabeth\" and \"Artie\"");
printNames(people);

// 11.Create a new variable called withBob and set it equal to the people array concatenated with
// the string of "Bob".

let withBob = people.concat(["Bob"]);

console.log("concatenate with \"Bob\"");
printNames(withBob);
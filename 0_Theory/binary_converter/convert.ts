console.log("hello world 2.0")

const mapping: string[] = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"]

const number = prompt("number: ") as string;
const base = prompt("base: ") as string;
// console.log(number);
// console.log(base);

// var numArray = number.split("");
// console.log(numArray);

var numint = parseInt(number, 10)
var baseint = parseInt(base, 10)

// console.log("mod of " + number + "/" + base + ": " + (numint % baseint))


var result: string[] = [];
var done = false;
while (done == false) {
  const curMod = numint % baseint;
  // console.log("current modulo: "+curMod)
  numint = Math.floor(numint / baseint);
  result.push(curMod.toString());
  if (numint <= 0) {
    done = true;
  }
}
var resultstring = "";
for (var i = result.length-1; i >= 0; i--){
  resultstring += mapping[parseInt(result[i], 10)];
  // console.log("test " + i.toString());
}
console.log("result: " + result);
console.log("result string: "+resultstring)

// divide number by target base
// target modulo is next number in output array
//
//
// turn array into number(?)

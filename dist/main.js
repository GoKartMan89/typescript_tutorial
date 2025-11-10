var main = function () {
    fizzBuzz();
    fizzBuzzConsole();
};
var fizzBuzz = function () {
    for (var i = 1; i < 101; i++) {
        if (i % 5 == 0 && i % 3 == 0) {
            document.getElementById('output').textContent += "fizzbuzz";
        }
        else if (i % 3 == 0) {
            document.getElementById('output').textContent += "fizz";
        }
        else if (i % 5 == 0) {
            document.getElementById('output').textContent += "buzz";
        }
        else {
            var it = i;
            document.getElementById('output').textContent += it;
        }
        if (i != 100) {
            document.getElementById('output').textContent += ", ";
        }
    }
};
var fizzBuzzConsole = function () {
    for (var i = 1; i < 101; i++) {
        if (i % 5 == 0 && i % 3 == 0) {
            console.log("fizzbuzz");
        }
        else if (i % 3 == 0) {
            console.log("fizz");
        }
        else if (i % 5 == 0) {
            console.log("buzz");
        }
        else {
            var it = i;
            console.log(it);
        }
    }
};
main();

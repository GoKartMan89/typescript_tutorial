const main = () => {
    fizzBuzz();
    fizzBuzzConsole();
}

const fizzBuzz = () => {
    for (let i = 1; i < 101; i++){
        if (i % 5 == 0 && i % 3 == 0){
            document.getElementById('output').textContent += "fizzbuzz";
        }
        else if (i % 3 == 0){
            document.getElementById('output').textContent += "fizz";
        }
        else if (i % 5 == 0){
            document.getElementById('output').textContent += "buzz";
        }
        else{
            let it = i as unknown;
            document.getElementById('output').textContent += (it as string);
        }
        if (i != 100){
            document.getElementById('output').textContent += ", ";
        }
    }
}

const fizzBuzzConsole = () => {
    for (let i = 1; i < 101; i++){
        if (i % 5 == 0 && i % 3 == 0){
            console.log("fizzbuzz");
        }
        else if (i % 3 == 0){
            console.log("fizz");
        }
        else if (i % 5 == 0){
            console.log("buzz");
        }
        else{
            let it = i as unknown;
            console.log(it as string);
        }
    }
}

main();
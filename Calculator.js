//implementation of arrow function iss compulsory in this assignment
/*export let add = (x,y) => x+y // no curly braces required because just one statement included
export let sub= (x,y) => x-y
export let mul = (x,y) => x*y
export let div = (x,y) => {//curly braces is required because more than one statement is included
    if(y === 0)
        return "Can't divide by 0"
    else
        return x/y
}*/
// Calculator functions (plain JS, works perfectly with jQuery)

function add(x, y) {
    return x + y
}

function sub(x, y) {
    return x - y
}

function mul(x, y) {
    return x * y
}

function div(x, y) {
    if (y === 0) {
        return "Can't divide by 0"
    }
    return x / y
}

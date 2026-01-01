// DOM selection
const $num1 = $('#num1')
const $num2 = $('#num2')
const $operator = $('#symbol')
const $resultBox = $('#result')

// Buttons
$('#btn_add').on('click', () => $operator.val('+'))
$('#btn_sub').on('click', () => $operator.val('-'))
$('#btn_mul').on('click', () => $operator.val('*'))
$('#btn_div').on('click', () => $operator.val('/'))

// Arrow function implementations
const add = (x, y) => x + y
const sub = (x, y) => x - y
const mul = (x, y) => x * y
const div = (x, y) => y === 0 ? "Can't divide by 0" : x / y

// Result logic (NO switch case)
$('#btn_res').on('click', () => {
    let x = $num1.val()
    let y = $num2.val()

    if (x === "") return alert("Please enter num1")
    if (y === "") return alert("Please enter num2")
    if (!$operator.val()) return alert("Please select operation")

    x = parseInt(x)
    y = parseInt(y)

    let res

    if ($operator.val() === '+') {
        res = add(x, y)
    }
    else if ($operator.val() === '-') {
        res = sub(x, y)
    }
    else if ($operator.val() === '*') {
        res = mul(x, y)
    }
    else if ($operator.val() === '/') {
        res = div(x, y)
    }

    $resultBox.val(res)
})

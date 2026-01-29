const question = [{
    'que': 'which of the following is a markup language?',
    'a': 'HTML',
    'b': 'CSS',
    'c': 'Javascript',
    'd': 'Java',
    'correct': 'a'
},
{
    'que': 'Which HTML tag is used to define a table row?',
    'a': '<tr>',
    'b': '<td>',
    'c': '<th>',
    'd': '<table>',
    'correct': 'a'
},

{
    'que': 'Which CSS property is used to control the spacing between elements’ content and border?',
    'a': 'margin',
    'b': 'padding',
    'c': 'border-spacing',
    'd': 'gap',
    'correct': 'b'
},

{
    'que': 'Which JavaScript method is used to convert a JSON string into a JavaScript object?',
    'a': 'JSON.stringify()',
    'b': 'JSON.convert()',
    'c': 'JSON.parse()',
    'd': 'JSON.object()',
    'correct': 'c'
},

{
    'que': 'Which HTTP method is primarily used to update existing data on a server?',
    'a': 'GET',
    'b': 'POST',
    'c': 'PUT',
    'd': 'DELETE',
    'correct': 'c'
},

{
    'que': 'Which data structure uses the FIFO (First In First Out) principle?',
    'a': 'Stack',
    'b': 'Queue',
    'c': 'Tree',
    'd': 'Graph',
    'correct': 'b'
}

]

let index = 0;
let total = question.length;
let right = 0;
let wrong = 0;
const quesBox = document.getElementById("quesBox")
const optionInputs = document.querySelectorAll('.options') 
const loadQuestion = () => {
    if(index === total){
        return endQuiz()
    }
    reset();
    const data = question[index]
    console.log(data)
    quesBox.innerText = data.que;
    quesBox.innerText = `${index+1}) ${data.que}`;
    optionInputs[0].nextElementSibling.innerText = data.a;
    optionInputs[1].nextElementSibling.innerText = data.b;
    optionInputs[2].nextElementSibling.innerText = data.c;
    optionInputs[3].nextElementSibling.innerText = data.d;
}

const submitQuiz = () => {
    const data = question[index]
    const ans = getAnswer()
    if(ans === data.correct){
        right++;
    } else{
        wrong++;
    }
    index++;
    loadQuestion();
    return;
}

const getAnswer = () => {
    let answer;
    optionInputs.forEach(
        (input) => {
            if(input.checked){
                answer = input.value;
            }
        }
    )
    return answer;
}

const reset = () =>{
    optionInputs.forEach(
        (input) => {
            input.checked = false;
        }
    )
}

const endQuiz = () =>{
    document.getElementById("box").innerHTML = `
    <div style="text-align: center">
        <h3> Thank You </h3>
        <h2> ${right} / ${total} are correct </h2>
    </div>
    `
}

loadQuestion();

const question = document.querySelector(".question")
const choiceContainer = document.querySelector(".choice-btn-container")
const choices = document.querySelectorAll(".btn")
const nextBtn = document.querySelector(".Next-btn")
const scoreEle = document.querySelector(".score")
const questionCounter = document.querySelector(".question-num")
const resetBtn = document.createElement("button");
const explanation = document.querySelector(".explanation")

const data = [
  {
    "question": "What is the output of `console.log(typeof typeof 1)`?",
    "choices": ['"number"', '"string"', '"undefined"', '"object"'],
    "answer": '"string"',
    "explanation": "`typeof 1` returns `'number'`. Then `typeof 'number'` returns `'string'`, so the result is `'string'`."
  },
  {
    "question": "Which of the following is **not** a falsy value in JavaScript?",
    "choices": ["0", '""', "false", "'0'"],
    "answer": "'0'",
    "explanation": "The string `'0'` is a non-empty string and therefore truthy. The values `0`, `''`, and `false` are falsy."
  },
  {
    "question": "What will `console.log(0.1 + 0.2 === 0.3)` print?",
    "choices": ["true", "false", "undefined", "NaN"],
    "answer": "false",
    "explanation": "Due to floating-point precision issues, `0.1 + 0.2` equals `0.30000000000000004`, not `0.3`."
  },
  {
    "question": "What does the `this` keyword refer to in a regular function called in the global scope?",
    "choices": ["The function itself", "The global object (window in browsers)", "undefined", "null"],
    "answer": "The global object (window in browsers)",
    "explanation": "In non-strict mode, `this` in a regular function called globally refers to the global object (`window` in browsers)."
  },
  {
    "question": "What is the result of `[] + []` in JavaScript?",
    "choices": ['""', '"[object Object]"', "undefined", "[]"],
    "answer": '""',
    "explanation": "Both arrays are coerced to strings (`'' + ''`), resulting in an empty string."
  },
  {
    "question": "Which method removes the last element from an array and returns it?",
    "choices": [".shift()", ".pop()", ".push()", ".slice()"],
    "answer": ".pop()",
    "explanation": "`.pop()` removes and returns the last element. `.shift()` removes the first."
  },
  {
    "question": "What will `console.log(1 < 2 < 3)` output?",
    "choices": ["true", "false", "NaN", "undefined"],
    "answer": "true",
    "explanation": "JavaScript evaluates left-to-right: `(1 < 2)` is `true`, then `true < 3` coerces `true` to `1`, so `1 < 3` is `true`."
  },
  {
    "question": "What will `console.log(3 > 2 > 1)` output?",
    "choices": ["true", "false", "NaN", "undefined"],
    "answer": "false",
    "explanation": "`(3 > 2)` is `true`, then `true > 1` coerces `true` to `1`, so `1 > 1` is `false`."
  },
  {
    "question": "Which of the following creates a deep copy of an object (assuming no circular references)?",
    "choices": ["Object.assign({}, obj)", "JSON.parse(JSON.stringify(obj))", "{ ...obj }", "Object.create(obj)"],
    "answer": "JSON.parse(JSON.stringify(obj))",
    "explanation": "Only `JSON.parse(JSON.stringify(obj))` creates a true deep copy for plain objects."
  },
  {
    "question": "What is the output of `console.log([1, 2, 3].map(parseInt))`?",
    "choices": ["[1, 2, 3]", "[1, NaN, NaN]", "[1, 2, NaN]", "[0, 1, 2]"],
    "answer": "[1, NaN, NaN]",
    "explanation": "`parseInt` is called with radix: `parseInt('1', 0)` → 1, `parseInt('2', 1)` → NaN, `parseInt('3', 2)` → NaN."
  },
  {
    "question": "What does `Array.isArray([])` return?",
    "choices": ["true", "false", "undefined", "Error"],
    "answer": "true",
    "explanation": "`Array.isArray()` returns `true` for arrays and `false` for other objects."
  },
  {
    "question": "What is the result of `'5' - 3`?",
    "choices": ["2", "'2'", "NaN", "8"],
    "answer": "2",
    "explanation": "The subtraction operator coerces `'5'` to number `5`, so `5 - 3 = 2`."
  },
  {
    "question": "What is the result of `'5' + 3`?",
    "choices": ["8", "'8'", "'53'", "NaN"],
    "answer": "'53'",
    "explanation": "The addition operator with a string coerces the number to a string: `'5' + '3' = '53'`."
  },
  {
    "question": "Which keyword prevents a variable from being redeclared?",
    "choices": ["var", "let", "const", "static"],
    "answer": "const",
    "explanation": "`const` prevents reassignment and redeclaration. `let` prevents redeclaration but allows reassignment."
  },
  {
    "question": "What will `console.log(!!'hello')` output?",
    "choices": ["true", "false", "'hello'", "undefined"],
    "answer": "true",
    "explanation": "Double negation (`!!`) converts a value to boolean. Non-empty strings are truthy."
  },
  {
    "question": "What is the purpose of the `async` keyword before a function?",
    "choices": ["Makes the function run faster", "Allows the use of `await` inside", "Prevents errors", "Makes it synchronous"],
    "answer": "Allows the use of `await` inside",
    "explanation": "`async` functions return a promise and allow `await` to pause execution until a promise resolves."
  },
  {
    "question": "What does `Promise.resolve(5)` return?",
    "choices": ["5", "Promise { 5 }", "undefined", "Error"],
    "answer": "Promise { 5 }",
    "explanation": "It returns a promise that is already resolved with the value `5`."
  },
  {
    "question": "Which method adds one or more elements to the end of an array?",
    "choices": [".unshift()", ".push()", ".pop()", ".shift()"],
    "answer": ".push()",
    "explanation": "`.push()` adds to the end. `.unshift()` adds to the beginning."
  },
  {
    "question": "What is the output of `console.log([...'abc'])`?",
    "choices": ["['a', 'b', 'c']", '"abc"', "undefined", "Error"],
    "answer": "['a', 'b', 'c']",
    "explanation": "The spread operator with a string splits it into an array of characters."
  },
  {
    "question": "What will `setTimeout(() => console.log('hi'), 0)` do?",
    "choices": ["Print 'hi' immediately", "Print 'hi' after 1 second", "Print 'hi' after the current call stack clears", "Never print"],
    "answer": "Print 'hi' after the current call stack clears",
    "explanation": "Even with `0` delay, `setTimeout` schedules the callback to run after the current execution context."
  }
]

let index = 0;
let currentAnswerSelected = false;
let score = 0;


function handleNext(){
  
    if(index < data.length){
      nextBtn.disabled = true;
      nextBtn.classList.add("disabled-btn");
        // Set question and choices for CURRENT index (before incrementing)
        question.textContent = data[index].question
        choices.forEach((choice,idx)=>{
            choice.textContent = data[index].choices[idx];
            // Remove any previous answer styling
            choice.classList.remove("not-answer","answer")
            choice.disabled = false
        })

        if(index === data.length - 1){
          nextBtn.textContent = "Finish"
        }else{
          nextBtn.textContent = "Next"
        }

        questionCounter.querySelector("span").innerText = index + 1;
        scoreEle.querySelector("span").innerText = `${score}/${data.length}`;
        explanation.classList.add("hidde")
    }else{
        alert("Quiz completed!")
    }
}

handleNext()



nextBtn.addEventListener("click",()=>{
  index++

  if(index < data.length){
    currentAnswerSelected = false;
    handleNext()
  }else{
    question.textContent = `🎉 Quiz finished! Your score: ${score}/${data.length}`;
    choiceContainer.classList.add('hidde');
    nextBtn.style.display = "none";
    scoreEle.parentElement.style.display= "none"

    resetBtn.textContent = "RESET"
    resetBtn.classList.add("Next-btn")
    nextBtn.parentElement.appendChild(resetBtn)
  }


})


choiceContainer.addEventListener("click",(e)=>{
  if(e.target.tagName ==="BUTTON" && !currentAnswerSelected){

     nextBtn.disabled = false
    const correctAnswer = data[index].answer

    // Mark all choices as unclickable 
    choices.forEach(btn => btn.disabled = true);

      if(e.target.textContent === data[index].answer){
          e.target.classList.add("answer")
          score++;
          
      }else{
         e.target.classList.add("not-answer");

         // Highlight correct answer
        choices.forEach(choice => {
          if (choice.textContent === correctAnswer) {
            choice.classList.add("answer");
          }
        });

        explanation.classList.remove("hidde")
        explanation.innerHTML = `<span>Explanation:</span> ${data[index].explanation}`;
        
      }
      currentAnswerSelected = true; // Lock answer
      nextBtn.disabled = false;
      nextBtn.classList.remove("disabled-btn")
  }
})

function handleReset(){
  index = 0;
  score = 0;
  currentAnswerSelected = false;

  nextBtn.style.display = "block";
  scoreEle.parentElement.style.display= "block";
  choiceContainer.classList.remove('hidde');
  resetBtn.remove()
  
  handleNext();
}

resetBtn.addEventListener("click",handleReset)
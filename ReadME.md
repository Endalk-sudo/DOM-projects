### 5 DOM Practice Projects

Here are five beginner-to-intermediate projects focused on DOM manipulation using vanilla JavaScript. Each one builds key skills like selecting elements, creating/removing nodes, handling events, and updating content dynamically. Start with basic HTML/CSS, then add JS for interactivity.

1. **Interactive To-Do List**  
   Build a list where users can add tasks via an input form, mark them as complete (toggle classes/styles), and delete items. Practice: `createElement`, `appendChild`, `removeChild`, event listeners on buttons.

2. **Dynamic Quiz Game**  
   Create a multiple-choice quiz that loads questions from an array, highlights correct answers, tracks scores, and shows results at the end. Practice: Querying forms/radio buttons, updating text content, conditional class changes.

3. **Image Carousel/Slider**  
   Design a gallery with thumbnails that, when clicked, update a main image display with navigation arrows for prev/next. Practice: `querySelectorAll` for loops, `src` attribute swaps, smooth transitions via `classList.toggle`.

4. **Real-Time Form Validator**  
   Develop a signup form that checks inputs (e.g., email, password) on blur/focus, displaying error messages or success icons dynamically. Practice: Event delegation, `addEventListener` for inputs, inserting error spans.

5. **Accordion FAQ Section**  
   Make expandable FAQ cards where clicking a question toggles the answer's visibility and collapses others. Practice: Traversing parent/child elements, `style.display` or height animations, preventing multiple open states.

6. ### **Drag-and-Drop Kanban Board** (Intermediate to Advanced)  
   Build a Trello-like board with draggable cards across multiple columns (e.g., To Do, In Progress, Done). Users can add new cards/columns, reorder via drag, and save state to localStorage. Practice: Drag events (`dragstart`, `dragover`, `drop`), dynamic positioning (`getBoundingClientRect`), data transfer via `dataTransfer`, complex event delegation, and integrating storage for persistence. This ramps up with collision detection and smooth animations using `transform`.




   Absolutely! Adding a **timer** with `setTimeout` (and likely `setInterval`) is a great way to level up your quiz. Let’s break it down clearly so you **understand and own it**.

---

## 🕒 Part 1: `setTimeout` — The Basics

### What is `setTimeout`?
- It **delays** a function execution by a given number of **milliseconds**.
- It runs **once**, not repeatedly.

### Syntax:
```js
setTimeout(() => {
  // code to run later
}, delayInMilliseconds);
```

### Example:
```js
console.log("Start");

setTimeout(() => {
  console.log("This runs after 2 seconds");
}, 2000); // 2000 ms = 2 seconds

console.log("End");
```

**Output order:**
```
Start
End
(This pauses 2 seconds…)
This runs after 2 seconds
```

> 🔑 Key idea: JavaScript **doesn’t wait** — it schedules the function and keeps going!

---

## 🔁 Part 2: `setInterval` — For Counting Down

For a **countdown timer**, you usually want something that updates **every second** (e.g., 10 → 9 → 8…).

That’s where `setInterval` shines!

### Syntax:
```js
const intervalId = setInterval(() => {
  // runs every X ms
}, intervalInMilliseconds);
```

### Example: 10-second countdown
```js
let timeLeft = 10;

const timer = setInterval(() => {
  console.log(timeLeft);
  timeLeft--;

  if (timeLeft < 0) {
    clearInterval(timer); // stops the interval
    console.log("Time's up!");
  }
}, 1000); // every 1000 ms = 1 second
```

---

## 🎯 Part 3: Apply to Your Quiz

You want:
- Each question has **10 seconds** to answer
- If time runs out → auto-move to next question (or mark as wrong)
- Timer resets for each new question

### Step-by-Step Plan

1. **Add a timer display** in HTML
2. **Start a countdown** when a question loads
3. **Clear the previous timer** when moving to next question (to avoid multiple timers!)
4. **Handle timeout**: auto-submit or skip

---

### ✅ Step 1: Add Timer to HTML

Inside your `.quiz-container`, add:

```html
<div class="timer">Time: <span id="time-left">10</span>s</div>
```

And style it in CSS (optional but nice):

```css
.timer {
  font-size: 1.2rem;
  margin: 1rem 0;
  color: #e74c3c;
  font-weight: bold;
}
```

---

### ✅ Step 2: Add Timer Logic in JS

Add these variables at the top:

```js
const timeLeftEl = document.getElementById("time-left");
let timeLeft = 10;
let countdown; // to store the interval ID
```

Update your `handleNext()` function to **start a new timer**:

```js
function handleNext() {
  if (index < data.length) {
    // Reset UI
    question.textContent = data[index].question;
    choices.forEach((choice, idx) => {
      choice.textContent = data[index].choices[idx];
      choice.classList.remove("answer", "not-answer");
      choice.disabled = false;
    });

    // Reset timer
    timeLeft = 10;
    timeLeftEl.textContent = timeLeft;
    nextBtn.disabled = true;
    nextBtn.classList.add("disabled-btn");
    currentAnswerSelected = false;

    // Clear any existing timer (important!)
    if (countdown) clearInterval(countdown);

    // Start new countdown
    countdown = setInterval(() => {
      timeLeft--;
      timeLeftEl.textContent = timeLeft;

      if (timeLeft <= 0) {
        clearInterval(countdown);
        handleTimeUp();
      }
    }, 1000); // every second

    // Update Next button text
    nextBtn.textContent = index === data.length - 1 ? "Finish" : "Next";
  }
}
```

Now create a `handleTimeUp()` function:

```js
function handleTimeUp() {
  // Auto-disable choices
  choices.forEach(btn => btn.disabled = true);
  
  // Show correct answer
  const correctAnswer = data[index].answer;
  choices.forEach(choice => {
    if (choice.textContent === correctAnswer) {
      choice.classList.add("answer");
    } else {
      choice.classList.add("not-answer");
    }
  });

  // You can optionally NOT increment score here (since they timed out)
  currentAnswerSelected = true;

  // Enable Next button so user can proceed
  nextBtn.disabled = false;
  nextBtn.classList.remove("disabled-btn");
}
```

> 💡 This treats timeout like a **wrong answer** — but you could also just skip without marking.

---

### ✅ Step 3: Clear Timer on Manual Answer

If the user **answers before time runs out**, you should **stop the timer early**!

Update your choice click handler:

```js
choiceContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON" && !currentAnswerSelected) {
    // Stop the timer!
    clearInterval(countdown);

    // ... rest of your logic ...
    const correctAnswer = data[index].answer;
    choices.forEach(btn => btn.disabled = true);

    if (e.target.textContent === correctAnswer) {
      e.target.classList.add("answer");
      // score++; // if you add scoring later
    } else {
      e.target.classList.add("not-answer");
      choices.forEach(choice => {
        if (choice.textContent === correctAnswer) {
          choice.classList.add("answer");
        }
      });
    }

    currentAnswerSelected = true;
    nextBtn.disabled = false;
    nextBtn.classList.remove("disabled-btn");
  }
});
```

---

### ✅ Step 4: Clean Up at End

In your finish logic:

```js
// Inside Next click handler, when quiz ends:
clearInterval(countdown); // stop any running timer
```

---

## 🧠 Key Concepts You Just Learned

| Concept | Why It Matters |
|-------|----------------|
| `setTimeout` | Run something **once** after delay |
| `setInterval` | Run something **repeatedly** (e.g., countdown) |
| `clearInterval(id)` | **Stop** a running interval (prevents memory leaks & bugs!) |
| **Timer per question** | Reset and restart for each new question |
| **Early cleanup** | Stop timer if user answers manually |

---

## ✅ Final Result

- Each question gives **10 seconds**
- Timer shows in UI
- If time runs out → shows correct answer, lets user go next
- If user answers early → timer stops, no penalty (unless you want one!)

---

When you’re ready, you can even:
- Let user **pause** the quiz
- Make time **per question configurable**
- Add a **progress bar** that shrinks over time

But for now — this is a **solid, professional-looking feature**!

Want to try implementing it? I’ll help debug if anything acts up. 😊
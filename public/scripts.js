// -------------------- STUDENT INFO --------------------
const studentName = sessionStorage.getItem("studentName") || "Student";
const studentEmail = sessionStorage.getItem("studentEmail") || "idah@southernlabs.com";
const studentCourse = sessionStorage.getItem("studentCourse") || "N/A";
const studentDOB = sessionStorage.getItem("studentDOB") || "N/A";
const studentContact = sessionStorage.getItem("studentContact") || "N/A";
const studentAddress = sessionStorage.getItem("studentAddress") || "N/A";
const studentProvince = sessionStorage.getItem("studentProvince") || "N/A";

// -------------------- TEST STATE --------------------
let currentQuestion = parseInt(sessionStorage.getItem("currentQuestion")) || 0;
let score = parseInt(sessionStorage.getItem("score")) || 0;
const totalQuestions = 40;
const passMark = 60;

// -------------------- TIMER --------------------
let startTime = sessionStorage.getItem("startTime");
if (!startTime) {
  startTime = new Date();
  sessionStorage.setItem("startTime", startTime);
}

// Set end time to 30 minutes from start
const endTime = new Date(new Date(startTime).getTime() + 60 * 60 * 1000);

const timerEl = document.getElementById("timer");
let timerInterval = setInterval(updateTimer, 1000);

function updateTimer() {
  const now = new Date();
  let diff = Math.floor((endTime - now) / 1000);

  if (diff <= 0) {
    diff = 0;
    endTest();
  }

  const h = String(Math.floor(diff / 3600)).padStart(2, "0");
  const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
  const s = String(diff % 60).padStart(2, "0");

  timerEl.textContent = `Time Left: ${h}:${m}:${s}`;
}


// -------------------- 40 TRICKY QUESTIONS --------------------

const questions = [

    // ==================== EASY: Q1–Q10 ====================

    {
        instructions: "Q1: Number Sequence",
        question: "3, 6, 9, 12, 15, ?",
        options: ["17", "18", "20", "21"],
        answer: 1,
        example: "Add 3 to each number."
    },

    {
        instructions: "Q2: Mathematical Reasoning",
        question: "1, 4, 9, 16, 25, ?",
        options: ["30", "35", "36", "49"],
        answer: 2,
        example: "These are consecutive square numbers: 1², 2², 3², 4², 5², so the next is 6²."
    },

    {
        instructions: "Q3: Letter Sequence",
        question: "B, D, G, K, P, ?",
        options: ["T", "U", "V", "W"],
        answer: 2,
        example: "The letter jumps increase by +2, +3, +4, +5, then +6."
    },

    {
        instructions: "Q4: Number Pattern",
        question: "4, 8, 16, 32, 64, ?",
        options: ["96", "112", "128", "132"],
        answer: 2,
        example: "Multiply each number by 2."
    },

    {
        instructions: "Q5: Symbol Recognition",
        question: "Which symbol comes next?\n\n◆ ● ◆ ● ◆ ● ?",
        options: ["●", "◆", "▲", "■"],
        answer: 1,
        example: "The diamond and circle alternate."
    },

    {
        instructions: "Q6: Probability",
        question: "A bag contains 5 red balls, 7 blue balls and 8 green balls. If one ball is selected randomly, what is the probability of selecting a blue ball?",
        options: ["7/20", "5/20", "8/20", "1/4"],
        answer: 0,
        example: "There are 20 balls in total, and 7 are blue. Probability = 7/20."
    },

    {
        instructions: "Q7: Alphabet Coding",
        question: "If CAT is coded as DBU, how would DOG be coded?",
        options: ["EPH", "EOG", "FPH", "DPI"],
        answer: 0,
        example: "Move every letter one position forward in the alphabet."
    },

    {
        instructions: "Q8: Speed and Distance",
        question: "A car travels 360 km in 4 hours at a constant speed. How long will it take to travel 450 km at the same speed?",
        options: ["4 hours", "5 hours", "6 hours", "7 hours"],
        answer: 1,
        example: "Speed = 360 ÷ 4 = 90 km/h. Time = 450 ÷ 90 = 5 hours."
    },

    {
        instructions: "Q9: Word Logic",
        question: "Which word is the opposite of 'Scarce'?",
        options: ["Rare", "Limited", "Abundant", "Insufficient"],
        answer: 2,
        example: "Scarce means limited or insufficient. Abundant means available in large quantities."
    },

    {
        instructions: "Q10: Logical Reasoning",
        question: "If 5 machines take 5 minutes to manufacture 5 products, how long would 100 machines take to manufacture 100 products, assuming all machines work at the same rate?",
        options: ["5 minutes", "20 minutes", "100 minutes", "500 minutes"],
        answer: 0,
        example: "Each machine produces one product in 5 minutes. Therefore, 100 machines produce 100 products in 5 minutes."
    },


    // ==================== MEDIUM: Q11–Q25 ====================

    {
        instructions: "Q11: Fibonacci Sequence",
        question: "1, 1, 2, 3, 5, 8, 13, ?",
        options: ["18", "20", "21", "24"],
        answer: 2,
        example: "Each number is the sum of the two numbers before it: 8 + 13 = 21."
    },

    {
        instructions: "Q12: Number Pattern",
        question: "2, 5, 10, 17, 26, ?",
        options: ["35", "36", "37", "38"],
        answer: 2,
        example: "The differences are +3, +5, +7, +9. The next difference is +11."
    },

    {
        instructions: "Q13: Number Matrix",
        question: "Find the missing number:\n\n2   3   6\n3   4   12\n4   5   ?",
        options: ["18", "20", "24", "25"],
        answer: 1,
        example: "Multiply the first number in each row by the second number."
    },

    {
        instructions: "Q14: Letter Sequence",
        question: "C, F, J, O, U, ?",
        options: ["A", "B", "C", "D"],
        answer: 1,
        example: "The jumps increase by +3, +4, +5, +6, then +7. Continue counting from U and wrap around the alphabet."
    },

    {
        instructions: "Q15: Ratio Reasoning",
        question: "The ratio of boys to girls in a class is 3:5. If there are 24 boys, how many girls are there?",
        options: ["30", "35", "40", "45"],
        answer: 2,
        example: "Three parts represent 24 boys. One part is 8, so five parts represent 40 girls."
    },

    {
        instructions: "Q16: Logical Deduction",
        question: "All VEX are RON. No RON are KEL. Which statement must be true?",
        options: [
            "All KEL are VEX",
            "No VEX are KEL",
            "Some VEX are KEL",
            "All RON are VEX"
        ],
        answer: 1,
        example: "If every VEX belongs to RON, and no RON belongs to KEL, then no VEX can belong to KEL."
    },

    {
        instructions: "Q17: Mathematical Reasoning",
        question: "A train travels 420 km in 6 hours. At the same speed, how far will it travel in 9 hours?",
        options: ["560 km", "600 km", "630 km", "680 km"],
        answer: 2,
        example: "Speed = 420 ÷ 6 = 70 km/h. Distance = 70 × 9 = 630 km."
    },

    {
        instructions: "Q18: Number Sequence",
        question: "4, 12, 36, 108, ?",
        options: ["216", "288", "324", "432"],
        answer: 2,
        example: "Multiply each number by 3."
    },

    {
        instructions: "Q19: Clock Reasoning",
        question: "What is the smaller angle between the hour hand and minute hand of a clock at exactly 3:30?",
        options: ["60°", "75°", "90°", "105°"],
        answer: 1,
        example: "At 3:30, the minute hand is at 180° and the hour hand is at 105°. The difference is 75°."
    },

    {
        instructions: "Q20: Probability Challenge",
        question: "A box contains 4 white balls, 6 black balls and 10 yellow balls. What is the probability of selecting a ball that is NOT yellow?",
        options: ["1/4", "1/2", "3/4", "2/5"],
        answer: 1,
        example: "There are 10 non-yellow balls out of 20 total balls. Probability = 10/20 = 1/2."
    },

    {
        instructions: "Q21: Word Puzzle",
        question: "Which word can be formed by rearranging the letters of LISTEN?",
        options: ["SILENT", "LITTLE", "STOLEN", "TINSEL"],
        answer: 0,
        example: "Rearrange all six letters to form SILENT."
    },

    {
        instructions: "Q22: Logical Ordering",
        question: "Four people, A, B, C and D, finish a race.\n\n• D finishes before A.\n• A finishes before B.\n• B finishes before C.\n\nWho must finish first?",
        options: ["A", "B", "C", "D"],
        answer: 3,
        example: "The order must be D, A, B, C."
    },

    {
        instructions: "Q23: Number Sequence",
        question: "3, 6, 11, 18, 27, ?",
        options: ["36", "37", "38", "40"],
        answer: 2,
        example: "The differences are +3, +5, +7, +9. The next difference is +11."
    },

    {
        instructions: "Q24: Work Rate Problem",
        question: "Worker A can complete a task in 6 days. Worker B can complete the same task in 3 days. If they work together at their usual rates, how many days will they take to complete the task?",
        options: ["1 day", "2 days", "3 days", "4 days"],
        answer: 1,
        example: "A completes 1/6 per day and B completes 1/3 per day. Together they complete 1/2 per day, so the task takes 2 days."
    },

    {
        instructions: "Q25: Average Reasoning",
        question: "The average of five consecutive odd numbers is 19. What is the largest number?",
        options: ["21", "23", "25", "27"],
        answer: 1,
        example: "The middle number of five consecutive odd numbers is their average. The numbers are 15, 17, 19, 21 and 23."
    },


    // ==================== HARD: Q26–Q40 ====================

    {
        instructions: "Q26: Advanced Number Sequence",
        question: "2, 6, 12, 20, 30, 42, ?",
        options: ["54", "56", "58", "60"],
        answer: 1,
        example: "The differences are +4, +6, +8, +10, +12. The next difference is +14."
    },

    {
        instructions: "Q27: Reverse Alphabet Challenge",
        question: "Z, W, S, N, H, ?",
        options: ["A", "B", "C", "D"],
        answer: 0,
        example: "Move backwards through the alphabet by 3, 4, 5, 6 and then 7 positions."
    },

    {
        instructions: "Q28: Advanced Pattern Recognition",
        question: "Find the next three numbers:\n\n2, 3, 5, 8, 13, 21, ?",
        options: [
            "33, 54, 87",
            "31, 44, 75",
            "34, 55, 89",
            "32, 53, 85"
        ],
        answer: 2,
        example: "Each number is the sum of the previous two. The next numbers are 13 + 21 = 34, 21 + 34 = 55, and 34 + 55 = 89."
    },

    {
        instructions: "Q29: Hidden Mathematical Operation",
        question: "If:\n\n2 × 5 = 12\n3 × 6 = 21\n4 × 7 = ?",
        options: ["28", "30", "32", "35"],
        answer: 2,
        example: "The hidden rule is (first number × second number) + first number. Therefore, (4 × 7) + 4 = 32."
    },

    {
        instructions: "Q30: Number Sequence Challenge",
        question: "3, 8, 18, 38, 78, ?",
        options: ["148", "156", "158", "160"],
        answer: 2,
        example: "Multiply by 2 and add 2 each time."
    },

    {
        instructions: "Q31: Advanced Logical Deduction",
        question: "All GLIPS are NORKS. No NORKS are VEKS. Some TAMS are GLIPS. Which statement must be true?",
        options: [
            "All TAMS are NORKS",
            "Some TAMS are not VEKS",
            "No TAMS are GLIPS",
            "All VEKS are TAMS"
        ],
        answer: 1,
        example: "Some TAMS are GLIPS, all GLIPS are NORKS, and no NORKS are VEKS. Therefore, those TAMS cannot be VEKS."
    },

    {
        instructions: "Q32: Number Matrix Challenge",
        question: "Find the missing number:\n\n2    4    20\n3    5    34\n4    6    ?",
        options: ["48", "50", "52", "54"],
        answer: 2,
        example: "The third number is the sum of the squares of the first two numbers. 2² + 4² = 20; 3² + 5² = 34; therefore 4² + 6² = 52."
    },

    {
        instructions: "Q33: Advanced Bridge Puzzle",
        question: "Four people must cross a bridge at night using one torch. Only two can cross at a time, and the torch must always accompany the people crossing. Their crossing times are 1, 2, 7 and 10 minutes. When two cross together, they move at the slower person's speed.\n\nWhat is the minimum total time for everyone to cross?",
        options: ["15 minutes", "16 minutes", "17 minutes", "20 minutes"],
        answer: 2,
        example: "1 and 2 cross (2 min); 1 returns (1 min); 7 and 10 cross (10 min); 2 returns (2 min); 1 and 2 cross again (2 min). Total = 17 minutes."
    },

    {
        instructions: "Q34: Age Reasoning",
        question: "A father is currently four times as old as his son. In 12 years, the father will be twice as old as his son. How old is the father now?",
        options: ["24 years", "32 years", "36 years", "40 years"],
        answer: 0,
        example: "Let the son's age be x. Father = 4x. In 12 years: 4x + 12 = 2(x + 12). Therefore x = 6 and the father is 24."
    },

    {
        instructions: "Q35: Probability Challenge",
        question: "A bag contains 3 red balls and 2 blue balls. Two balls are selected randomly, one after the other, WITHOUT replacing the first ball.\n\nWhat is the probability that both balls are red?",
        options: ["1/5", "3/10", "2/5", "1/2"],
        answer: 1,
        example: "The probability of the first red ball is 3/5. The probability of the second red ball is 2/4. Therefore, 3/5 × 2/4 = 6/20 = 3/10."
    },

    {
        instructions: "Q36: Average Speed Challenge",
        question: "A vehicle travels from Town A to Town B at 60 km/h and returns along the same route at 40 km/h.\n\nWhat is its average speed for the entire journey?",
        options: ["45 km/h", "48 km/h", "50 km/h", "52 km/h"],
        answer: 1,
        example: "For equal distances, average speed = 2 × first speed × second speed ÷ (first speed + second speed). Therefore, (2 × 60 × 40) ÷ 100 = 48 km/h."
    },

    {
        instructions: "Q37: Factorial Sequence",
        question: "2, 6, 24, 120, 720, ?",
        options: ["1440", "2880", "3600", "5040"],
        answer: 3,
        example: "The multipliers increase consecutively: ×3, ×4, ×5, ×6. The next multiplier is ×7, so 720 × 7 = 5040."
    },

    {
        instructions: "Q38: Logical Deduction",
        question: "In a group of five people, everyone shakes hands exactly once with every other person. How many handshakes take place in total?",
        options: ["5", "8", "10", "15"],
        answer: 2,
        example: "Each handshake is between a unique pair. The total is 5 × 4 ÷ 2 = 10."
    },

    {
        instructions: "Q39: Clock Angle Challenge",
        question: "A clock shows exactly 3:15. What is the smaller angle between the hour hand and minute hand?",
        options: ["0°", "7.5°", "15°", "22.5°"],
        answer: 1,
        example: "The minute hand is at 90°. The hour hand has moved 7.5° beyond the 3, reaching 97.5°. The difference is 7.5°."
    },

    {
        instructions: "Q40: Final Brain Teaser",
        question: "A bat and a ball cost R110 in total. The bat costs R100 more than the ball. How much does the ball cost?",
        options: ["R5", "R10", "R15", "R20"],
        answer: 0,
        example: "If the ball costs R5, the bat costs R105. Together they cost R110. The tempting answer of R10 is incorrect."
    }

];

// -------------------- DOM ELEMENTS --------------------
const instructionsEl = document.getElementById("instructions");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const finalResultEl = document.getElementById("finalResult");

// -------------------- RENDER QUESTIONS --------------------
function renderQuestion(){
  if(currentQuestion >= questions.length){
    endTest();
    return;
  }
  const q = questions[currentQuestion];
  instructionsEl.textContent = q.instructions + " (Example: " + q.example + ")";
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach((opt,i)=>{
    const label = document.createElement("label");
    label.innerHTML = `<input type="radio" name="option" value="${i}"> ${opt}`;
    optionsEl.appendChild(label);
  });
  scoreEl.textContent = `Score: ${Math.floor(score/currentQuestion*100)||0}%`;
}
renderQuestion();

// -------------------- BUTTON LOGIC --------------------
document.getElementById("nextBtn").addEventListener("click", ()=>{
  const selected = document.querySelector('input[name="option"]:checked');
  if(selected){
    const val = parseInt(selected.value);
    if(val === questions[currentQuestion].answer){ score++; }
    currentQuestion++;
    sessionStorage.setItem("currentQuestion", currentQuestion);
    sessionStorage.setItem("score", score);
    renderQuestion();
  } else {
    alert("Select an option or skip!");
  }
});

document.getElementById("skipBtn").addEventListener("click", ()=>{
  currentQuestion++;
  sessionStorage.setItem("currentQuestion", currentQuestion);
  renderQuestion();
});

// -------------------- ANTI-CHEAT --------------------
let cheatCount = 0;
const maxCheats = 3;
let testActive = true;

function handleCheat(reason){
  if(!testActive) return;

  cheatCount++;

  allowBlur = false;
  alert(`${reason}\n\nViolations: ${cheatCount}/${maxCheats}`);
  allowBlur = true;

  if(cheatCount >= maxCheats){
    allowBlur = false;
    alert("Too many violations. The test will now end and you have FAILED.");
    endTest(true);
  }
}

// Detect tab switching
window.addEventListener('blur', () => {
  if(allowBlur){
    handleCheat("Do not leave the test window!");
  }
});

// Disable right-click
window.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  handleCheat("Right-click is disabled!");
});

// Detect DevTools
window.addEventListener('keydown', (e) => {
  if (
    e.key === "F12" ||
    (e.ctrlKey && e.shiftKey && e.key === "I") ||
    (e.ctrlKey && e.shiftKey && e.key === "J") ||
    (e.ctrlKey && e.key === "U")
  ) {
    handleCheat("Developer tools are not allowed!");
  }
});



// -------------------- END TEST --------------------
function endTest(forceFail = false) {
  testActive = false;
  clearInterval(timerInterval);

  const percent = forceFail ? 0 : Math.floor((score / questions.length) * 100);
  const pass = !forceFail && percent >= passMark;

  // Track attempts
  let attempts = parseInt(localStorage.getItem("attempts")) || 0;
  attempts++;
  localStorage.setItem("attempts", attempts);

  // Save results in sessionStorage for result.html
  sessionStorage.setItem("score", score);
  sessionStorage.setItem("percent", percent);
  sessionStorage.setItem("pass", pass ? "true" : "false");
  sessionStorage.setItem("attempt", attempts);

  // -------------------- SEND RESULTS TO SERVER --------------------
  fetch("/submit-results", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      studentName,
      studentEmail,
      studentCourse,
      studentDOB,
      studentProvince,
      studentContact,
      studentAddress,
      score,
      totalQuestions: questions.length,
      percent
    })
  })
    .then(res => res.json())
    .then(data => {
      console.log("Email status:", data.message);
      // Redirect after sending results
      window.location.href = "result.html";
    })
    .catch(err => {
      console.error("Email error:", err);
      // Redirect anyway, don't block student
      window.location.href = "result.html";
    });
}


// -------------------- START BUTTON --------------------
document.getElementById("startBtn").addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const course = document.getElementById("course").value;
  const studentDOB = document.getElementById("studentDOB").value.trim(); 
  const studentProvince = parseInt(document.getElementById("province").value);
  const contact = document.getElementById("contact").value.trim();
  const address = document.getElementById("address").value.trim();

  if(!name || !email || !course || !dateOfBirth || !contact || !address || !province){
    alert("Please fill in all fields.");
    return;
  }

  sessionStorage.setItem("studentName", name);
  sessionStorage.setItem("studentEmail", email);
  sessionStorage.setItem("studentCourse", course);
  sessionStorage.setItem("studentDOB", dateOfBirth);
  sessionStorage.setItem("studentContact", contact);
  sessionStorage.setItem("studentAddress", address);
  sessionStorage.setItem("studentProvince", province);
  sessionStorage.setItem("currentQuestion", "0");
  sessionStorage.setItem("score", "0");
  sessionStorage.setItem("startTime", new Date());

  window.location.href = "result.html";
});

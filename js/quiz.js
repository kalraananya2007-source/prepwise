let quizData = [

    {
        question: "Which keyword is block scoped?",
        options: ["var", "let", "function", "console"],
        answer: "let"
    },

    {
        question: "Which method is used to filter arrays?",
        options: ["map()", "filter()", "push()", "pop()"],
        answer: "filter()"
    },

    {
        question: "Which storage stores data permanently?",
        options: ["sessionStorage", "localStorage", "cookies", "DOM"],
        answer: "localStorage"
    },

    {
        question: "Which symbol is used for strict equality?",
        options: ["=", "==", "===", "!="],
        answer: "==="
    }

];



let question = document.getElementById("question");

let options = document.getElementById("options");

let nextBtn = document.getElementById("nextBtn");

let scoreText = document.getElementById("scoreText");



let currentQuestion = 0;

let score = 0;



function loadQuestion(){

    let currentData = quizData[currentQuestion];

    question.textContent = currentData.question;

    options.innerHTML = "";



    currentData.options.forEach(function(option){

        let button = document.createElement("button");

        button.textContent = option;

        button.classList.add("optionBtn");



        button.addEventListener("click", function(){

            if(option === currentData.answer){

                score++;

            }

            nextBtn.style.display = "block";

        });



        options.appendChild(button);

    });

}



/* Next Button */

nextBtn.addEventListener("click", function(){

    currentQuestion++;



    if(currentQuestion < quizData.length){

        loadQuestion();

        nextBtn.style.display = "none";

    }

    else{

        question.textContent = "Quiz Finished!";

        options.innerHTML = "";

        nextBtn.style.display = "none";



        scoreText.textContent = "Your Score: " + score;



        localStorage.setItem("quizScore", score);

    }

});

/* Initial Question */
loadQuestion();
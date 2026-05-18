let questions = [

    {
        question: "What is hoisting in JavaScript?",

        answer:
        "Hoisting is JavaScript's default behavior of moving declarations to the top before execution."
    },

    {
        question: "Difference between var, let and const",

        answer:
        "var is function scoped, let is block scoped and const cannot be reassigned."
    },

    {
        question: "Explain closures in JavaScript",

        answer:
        "A closure allows a function to access variables from its outer function even after the outer function has finished."
    },

    {
        question: "What is event bubbling?",

        answer:
        "Event bubbling means an event moves from child element to parent element."
    },

    {
        question: "Difference between == and ===",

        answer:
        "== checks only value while === checks both value and datatype."
    },

    {
        question: "What is DOM Manipulation?",

        answer:
        "DOM Manipulation means changing HTML elements using JavaScript."
    },

    {
        question: "Explain localStorage in JavaScript",

        answer:
        "localStorage stores data permanently in the browser until manually deleted."
    },

    {
        question: "Difference between map() and filter()",

        answer:
        "map() transforms array elements while filter() selects elements based on condition."
    },

    {
        question: "What are arrow functions?",

        answer:
        "Arrow functions are shorter syntax for writing functions using =>."
    },

    {
        question: "Explain callback functions",

        answer:
        "A callback function is passed as an argument to another function."
    }

];



let questionList = document.getElementById("questionList");

let searchBox = document.getElementById("searchBox");



function displayQuestions(data){

    questionList.innerHTML = "";



    data.forEach(function(item){

        let li = document.createElement("li");



        li.innerHTML = `

            <h3 class="question">
                ${item.question}
            </h3>

            <p class="answer" style="display:none;">
                ${item.answer}
            </p>

        `;



        /* Click To Show Answer */

        li.addEventListener("click", function(){

            let answer = li.querySelector(".answer");



            if(answer.style.display === "none"){

                answer.style.display = "block";

            }

            else{

                answer.style.display = "none";

            }

        });



        questionList.appendChild(li);

    });

}



/* Initial Questions */

displayQuestions(questions);



/* Search Functionality */

searchBox.addEventListener("keyup", function(){

    let searchText = searchBox.value.toLowerCase();



    let filteredQuestions = questions.filter(function(item){

        return item.question
            .toLowerCase()
            .includes(searchText);

    });

    displayQuestions(filteredQuestions);

});
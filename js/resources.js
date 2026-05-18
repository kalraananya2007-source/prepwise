let resources = [

    {
        title: "HTML Basics",
        description: "Learn tags, forms, tables and semantic HTML.",
        type: "Notes",
        link: "https://developer.mozilla.org/en-US/docs/Web/HTML"
    },

    {
        title: "CSS Flexbox",
        description: "Understand layouts, alignment and responsiveness.",
        type: "Tutorial",
        link: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/"
    },

    {
        title: "JavaScript DOM",
        description: "Learn DOM manipulation and event handling.",
        type: "Video",
        link: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model"
    },

    {
        title: "Async JavaScript",
        description: "Understand promises, async and await.",
        type: "Article",
        link: "https://javascript.info/async"
    }

];



let resourceContainer = document.getElementById("resourceContainer");



resources.forEach(function(resource){

    let card = document.createElement("div");

    card.classList.add("card");



    card.innerHTML = `

        <h3>${resource.title}</h3>

        <p>${resource.description}</p>

        <button class="resourceBtn">
            ${resource.type}
        </button>

    `;



    resourceContainer.appendChild(card);

    /* Button Functionality */

    let button = card.querySelector(".resourceBtn");



    button.addEventListener("click", function(){

        window.open(resource.link, "_blank");

    });

});
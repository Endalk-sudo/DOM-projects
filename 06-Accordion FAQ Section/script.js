const accordion = document.querySelector(".accordion");


function showAccordionContent(e){
    if(e.target.tagName === "BUTTON"){
        const content = e.target.parentElement.querySelector(".accordion-content");
        
        const accordionItems = accordion.querySelectorAll(".accordion-item");
        
        if(!content.classList.contains("show")){
            accordionItems.forEach(item => {
                const content =  item.querySelector(".accordion-content")
                content.classList.remove("show")
            });
        }
        
        content.classList.toggle("show")
    }
}

accordion.addEventListener("click",showAccordionContent)
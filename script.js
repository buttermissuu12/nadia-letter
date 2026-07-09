const openBtn = document.getElementById("openBtn");
const hero = document.querySelector(".hero");
const content = document.querySelector(".content");

openBtn.addEventListener("click", () => {

    hero.style.display = "none";

    content.classList.remove("hidden");

});

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(".photo-card, .letter, .memory-box").forEach(el => {
    observer.observe(el);
});
const memoryBtn = document.getElementById("memoryBtn");
const memoryContent = document.getElementById("memoryContent");

console.log(memoryBtn);
console.log(memoryContent);
memoryBtn.addEventListener("click", () => {

    memoryContent.classList.remove("hidden");

    const memories = memoryContent.querySelectorAll("p");

    memories.forEach((memory, index) => {

        setTimeout(() => {

            memory.classList.add("show");

        }, index * 1200);

    });

    memoryBtn.style.display = "none";

});
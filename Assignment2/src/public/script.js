const form = document.querySelector("form");
const name = document.getElementById("name");
const outputContent = document.getElementById("output");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const content = name.value;
    outputContent.textContent = `Hello, ${content}. Nice to meet you!`;
});
let btn = document.querySelectorAll('.btn');

btn.forEach((button) => {
    button.addEventListener('click', (e) => {
        console.log("button clicked");
    });
});
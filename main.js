function drawLotto() {
    const numbersDiv = document.getElementById("numbers");
    numbersDiv.innerHTML = "";

    let numbers = [];
    while(numbers.length < 6){
        let num = Math.floor(Math.random() * 45) + 1;
        if(!numbers.includes(num)){
            numbers.push(num);
        }
    }

    numbers.sort((a,b) => a-b);

    numbers.forEach((num, index) => {
        setTimeout(() => {
            const ball = document.createElement("div");
            ball.className = "ball";
            ball.textContent = num;
            numbersDiv.appendChild(ball);

            setTimeout(() => {
                ball.classList.add("show");
            }, 50);

        }, index * 500);
    });
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    
    const toggleBtn = document.getElementById("theme-toggle-btn");
    toggleBtn.textContent = newTheme === "dark" ? "☀️ 라이트 모드" : "🌙 다크 모드";
}

// 초기 테마 설정
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    
    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (toggleBtn) {
        toggleBtn.textContent = savedTheme === "dark" ? "☀️ 라이트 모드" : "🌙 다크 모드";
    }
});

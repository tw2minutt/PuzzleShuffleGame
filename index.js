    let timeLeft = 5;
    let timerId = null;
    let timerElement = document.getElementById("timer");
    let startbtn = document.getElementById("start-btn");
    let endBtn = document.getElementById("end-btn");
    let cardContainer = document.querySelector(".card-container");
    const totalCard = 12;
    let moves = 0;
    let cardArr = [];
    let gameActive = false;

    //timer function 
    function timerFunc() {
        timerElement.innerHTML = "";
        timerElement.innerHTML = timeLeft + " giây";
        // Tạo interval
        if (timerId){
            clearInterval(timerId);
        } 
        timerId = setInterval(() => {
            timeLeft = timeLeft - 1;
            timerElement.innerHTML = timeLeft + " giây";
            if(timeLeft <= 0){
                clearInterval(timerId);
                playerLose();
                timerElement.innerHTML = "Hết giờ!";
                timeLeft = 0;
            }
        }, 1000);
    }
   
    // stop timer
    function stopTimer() {
        clearInterval(timerId);
    }

    // Tạo mảng từ 1 đến 12
    function createArray(arr){
        for(let i = 1; i <= totalCard; i++){
            arr = cardArr.push(i);
        }
        return arr;
    }
    createArray(cardArr);

    // Hàm shuffle Fisher-Yates
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
      return array;
    }

    // Gọi hàm shuffle
    let randomArr = shuffle(cardArr);
    console.log(randomArr);

    //cho random Arr vào ma trận 4x3
    let matrix = [];
    function createMatrix(arr){
        for(let i = 0; i< 3;i++){
            matrix.push(arr.slice(i * 4, i * 4 + 4));
        }
        return arr;
    }
    console.log(matrix);

    let selectedIndex = 0;
    function render(){
        cardContainer.innerHTML = "";
        randomArr.forEach((num, index) => { 
            let card = document.createElement("div");
            card.className = "card";
            card.textContent = num;
            if(index === selectedIndex) {
                card.classList.add("selected");
            }
            cardContainer.appendChild(card);
        }); 
    }

    function playerWin() {
        let winArr = Array.from({length: totalCard}, (_, i) => i + 1);
        if(JSON.stringify(randomArr) === JSON.stringify(winArr)) {
            alert("Bạn đã chiến thắng!");
        }
    }

    function playerLose(){
        if(timeLeft <= 0){
            alert("Bạn đã thua cuộc!");
        }
        gameActive = false;
        saveHistory();
        renderHistory();
    }

    function keyboardEvent() {
        document.addEventListener("keydown", e => {
            if(gameActive === false) return;
            let row = Math.floor(selectedIndex / 4);
            let col = selectedIndex % 4;
            let swapIndex = null;

            if (e.key === "w" && row > 0) {
                swapIndex = selectedIndex - 4;
            }
            if (e.key === "s" && row < 2) {
                swapIndex = selectedIndex + 4;
            }
            if (e.key === "a" && col > 0) {
                swapIndex = selectedIndex - 1;
            }
            if (e.key === "d" && col < 3) {
                swapIndex = selectedIndex + 1;
            }
            if (swapIndex !== null) {
                [randomArr[selectedIndex], randomArr[swapIndex]] = [randomArr[swapIndex], randomArr[selectedIndex]];
                selectedIndex = swapIndex;
                moves++;
                render();
                playerWin();
            }
        });
        
    }
    createMatrix(randomArr);
    render(matrix);
    renderHistory();

    function startBtnHidden() {
        startbtn.style.display = "none";
        endBtn.style.display = "block";
    }

    function endBtnHidden() {
        endBtn.style.display = "none";
        startbtn.style.display = "block";
    }

    startbtn.addEventListener("click", function() {
        gameActive = true;
        timeLeft = 60;
        moves = 0;
        timerFunc();
        startBtnHidden();
        keyboardEvent();
        render(matrix);
    });
    
    endBtn.addEventListener("click", function() {
        alert("Bạn đã thua cuộc!");
        gameActive = false;
        endBtnHidden();
        stopTimer(timeLeft);
        render(matrix);
        saveHistory();
        renderHistory();
        window.location.reload();
    });

    function saveHistory() {
        let history = JSON.parse(localStorage.getItem("gameHistory")) || [];
        history.push({
            id: history.length + 1,
            moves: moves,
            time: timeLeft >= 0 ? timeLeft : 0,
        });
        localStorage.setItem("gameHistory", JSON.stringify(history));
    }

    function renderHistory() {
        let history = JSON.parse(localStorage.getItem("gameHistory")) || [];
        let historyContainer = document.querySelector(".history-interface tbody");
        historyContainer.innerHTML = "";
        history.forEach(item => {
            let tr = document.createElement("tr");
            tr.innerHTML = `<td>${item.id}</td>
                            <td>${item.moves}</td>
                            <td>${item.time}</td>`;
            historyContainer.appendChild(tr);
        })
    }

    function clearHistory() {
        let container = document.querySelector(".button-instruction");
        container.innerHTML += `<button id="clear-history-btn">Xóa lịch sử</button>`;
        let clearHistoryBtn = document.getElementById("clear-history-btn");
        clearHistoryBtn.addEventListener("click", function() {
            localStorage.clear();
            renderHistory();
        });
    }

    clearHistory();
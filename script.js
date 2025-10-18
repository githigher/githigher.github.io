const leftBank = document.getElementById('left-bank');
const rightBank = document.getElementById('right-bank');
const boat = document.getElementById('boat');
const crossRiverBtn = document.getElementById('cross-river-btn');
const message = document.getElementById('message');

let boatLocation = 'left';
let locations = {
    farmer: 'left',
    wolf: 'left',
    goat: 'left',
    cabbage: 'left'
};

function moveItem(item) {
    const itemElement = document.getElementById(item);
    const boatItems = boat.querySelectorAll('.item');

    if (locations[item] === boatLocation) { // 从岸上到船上
        if (item === 'farmer') {
            if (boatItems.length > 0 && boat.contains(document.getElementById('farmer'))) {
                return; // 农夫已经在船上
            }
            boat.appendChild(itemElement);
            locations[item] = 'boat';
        } else if (boat.contains(document.getElementById('farmer'))) {
            if (boatItems.length < 2) {
                boat.appendChild(itemElement);
                locations[item] = 'boat';
            }
        }
    } else if (locations[item] === 'boat') { // 从船上到岸上
        if (boatLocation === 'left') {
            leftBank.appendChild(itemElement);
        } else {
            rightBank.appendChild(itemElement);
        }
        locations[item] = boatLocation;
    }
}

function crossRiver() {
    if (!boat.contains(document.getElementById('farmer'))) {
        showMessage("农夫必须在船上才能划船！");
        return;
    }

    crossRiverBtn.disabled = true;
    if (boatLocation === 'left') {
        boat.classList.remove('boat-left');
        boat.classList.add('boat-right');
        boatLocation = 'right';
    } else {
        boat.classList.remove('boat-right');
        boat.classList.add('boat-left');
        boatLocation = 'left';
    }

    setTimeout(() => {
        checkGameState();
        crossRiverBtn.disabled = false;
    }, 1000);
}

function checkGameState() {
    // 检查失败条件
    const leftItems = Array.from(leftBank.children).map(child => child.id);
    const rightItems = Array.from(rightBank.children).map(child => child.id);

    if (locations.farmer !== 'left') { // 农夫在右岸或船在右边
        if (leftItems.includes('wolf') && leftItems.includes('goat')) {
            endGame("狼吃了羊！");
            return;
        }
        if (leftItems.includes('goat') && leftItems.includes('cabbage')) {
            endGame("羊吃了白菜！");
            return;
        }
    }

    if (locations.farmer !== 'right') { // 农夫在左岸或船在左边
        if (rightItems.includes('wolf') && rightItems.includes('goat')) {
            endGame("狼吃了羊！");
            return;
        }
        if (rightItems.includes('goat') && rightItems.includes('cabbage')) {
            endGame("羊吃了白菜！");
            return;
        }
    }

    // 检查胜利条件
    if (rightBank.children.length === 4) {
        showMessage("恭喜你，成功过河！");
        crossRiverBtn.disabled = true;
    }
}

function endGame(msg) {
    showMessage(msg + " 游戏失败！");
    crossRiverBtn.disabled = true;
}

function showMessage(msg) {
    message.textContent = msg;
    setTimeout(() => {
        if (!msg.includes("成功")) {
            message.textContent = '';
        }
    }, 3000);
}

function resetGame() {
    leftBank.appendChild(document.getElementById('farmer'));
    leftBank.appendChild(document.getElementById('wolf'));
    leftBank.appendChild(document.getElementById('goat'));
    leftBank.appendChild(document.getElementById('cabbage'));
    
    // 清空右岸和船
    rightBank.innerHTML = '';
    boat.innerHTML = '';

    boat.classList.remove('boat-right');
    boat.classList.add('boat-left');
    boatLocation = 'left';

    locations = {
        farmer: 'left',
        wolf: 'left',
        goat: 'left',
        cabbage: 'left'
    };

    crossRiverBtn.disabled = false;
    message.textContent = '';
}
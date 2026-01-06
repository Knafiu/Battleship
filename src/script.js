import { gameboard } from "./gameboard.js";
console.log("Game started");
function game(){
    let gameOver = false;
    const board1 = document.querySelector(".user_fleet");
    const board2 = document.querySelector(".com_fleet");
    const user = gameboard();
    const computer = gameboard();
    function createBoard(){
        for (let i = 0; i<10; i++){
            for (let j = 0; j<10; j++){
                const button1 = document.createElement("button");
                const button2 = document.createElement("button");
                button1.classList = "but";
                button2.classList = "but";
                button1.dataset.x = i;
                button1.dataset.y = j;
                button2.dataset.x = i;
                button2.dataset.y = j;
                board1.appendChild(button1);
                board2.appendChild(button2);
            }
        }
        return true;
    }
    ///function to place ships for user
    function place_user(){
        let counter = 0;
        ///while counter is less than 5 we choose a randdom x,y and plaace it withter horizontal/vertical with a raandom nnumber between 2-5 and increment ccounter
        while (counter < 5){
            const x = Math.floor(Math.random() * 10);
            const y = Math.floor(Math.random() * 10);
            const len = Math.floor((Math.random() * 4)+2);
            const arr = ["horizontal", "vertical"];
            const dir = Math.floor(Math.random() * arr.length);
            const choice = arr[dir];
            if (user.place(x,y,len,choice)){
                counter ++;
            }
        }
        return true;

    }
    function place_com(){
        let counter = 0;
        ///while counter is less than 5 we choose a randdom x,y and plaace it withter horizontal/vertical with a raandom nnumber between 2-5 and increment ccounter
        while (counter < 5){
            const x = Math.floor(Math.random() * 10);
            const y = Math.floor(Math.random() * 10);
            const len =  Math.floor((Math.random() * 4)+2);
            const arr = ["horizontal", "vertical"];
            const dir = Math.floor(Math.random() * arr.length);
            const choice = arr[dir];
            if (computer.place(x,y,len,choice)){
                counter ++;
            }
        }
        return true;

    }

    ///function to ranndomy place ships for computere
   function click(){
    let target;
    board2.addEventListener("click", (e)=>{
        target = e.target;
        if (!(e.target.matches("button"))){
            return;
        }
        const x = Number(e.target.dataset.x);
        const y = Number(e.target.dataset.y);
        if (gameOver){
            return true;
        }
        else{
            if (user_attack(x,y,target)){
                if (computer.isAllHit()){
                    gameOver = true;
                    alert("user has won");
                    
                }
                else{
                    com_attack();
                }
                if (user.isAllHit()){
                    alert("Computer has won");
                    gameOver = true;
                    
                }
                
            }
        }  
   })
   
}
   function user_attack(x,y,target){
    /// attack computer board
    
        const result = computer.receiveAttacks(x,y);
        if (result === true){
            target.textContent = "X";
            return true;
        }
        else{
            return false;
        }

}

    function com_attack(){
        /// attack user board
        let x_cord;
        let y_cord;
        let success = false;
        while (!success){
            x_cord = Math.floor(Math.random() * 10);
            y_cord = Math.floor(Math.random() * 10);
            success = user.receiveAttacks(x_cord,y_cord);
        }
        
        const button = board1.querySelector(
            `button[data-x="${x_cord}"][data-y="${y_cord}"]`
            );
        button.textContent = "X";  
        return true;
        
        
    }
    createBoard();
    place_com();
    place_user();
    click();
    ///place user and com sships;
}
game();


/// uupon load user facing has battleship start and click starrt to deploy first ship
///after clicking start user ships gets deployed and displayed and computer shipss gets deployed but not displayed

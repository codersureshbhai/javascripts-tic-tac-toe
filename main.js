let cells = document.querySelectorAll(".cell");
let resBtn = document.querySelector("#rset-butoon");
let newGameBtn  =document.querySelector(".new-btn");
let msgContainer =document.querySelector(".msg-container");
let msg =document.querySelector("#msg");

let turnO = true;

const winPattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
const resetGame =()=>{
  turnO =true;
  enableBoxes();
  msgContainer.classList.add("hide");
}


cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    

    if (cell.innerText !== "") {
      return;
    }

    if (turnO) {
      cell.innerText = "O";
      turnO = false;
    } else {
      cell.innerText = "X";
      turnO = true;
    }
    checkWinner();
  });
});

const disableBoxes =()=>{
  for (let cell of cells){
     cell.style.pointerEvents = "none";
  }

}
const enableBoxes = () => {
  for (let cell of cells) {
    cell.style.pointerEvents = "auto"; // clicks wapas chalu
    cell.innerText = "";               // box ko empty bhi kar do (reset ke liye)
  }
  turnO = true; // game wapas O se start hoga
}

const shoWinner =(winner) =>{
  msg.innerText =`congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
}



const checkWinner = () => {
  for (let pattern of winPattern) {
    let pos1Val = cells[pattern[0]].innerText;
    let pos2Val = cells[pattern[1]].innerText;
    let pos3Val = cells[pattern[2]].innerText;

    if (pos1Val !="" && pos2Val !=""&& pos3Val !=""){
      if (pos1Val ===pos2Val && pos2Val === pos3Val){
        
        shoWinner(pos1Val)
      }
    }
  }
};

newGameBtn.addEventListener("click", resetGame);
resBtn.addEventListener("click", resetGame);

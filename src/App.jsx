import { useState } from 'react'


function App() {

  const [board, setBoard] = useState(Array(9).fill(null));

  const [isX, setisX] = useState(true);

  const winningCombo = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6],
  ]

  function getWinner(squares){
    for(let combination of winningCombo){
      const[a,b,c] = combination;              //if its containes the combo of the array then its a combination

      if(
        squares[a] &&                  //first we check if the sqaure is  O or X then simultaneously check further more
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ){ return squares[a] }
      }
      return null;
  }

  function handleSquareClick(idx){
    //case 1: check if the square to be clicked is already clicked or not? or if the game is already over or not?
    if(board[idx] || getWinner(board)) return;

    const updatedBoard = [...board];
    updatedBoard[idx] = isX ? "X" : "O";

    setBoard(updatedBoard);
    setisX(!isX);
  }

  function getGameStatus(){
    const winner = getWinner(board);

    if(winner) return `Winner: ${winner}`;

    if(board.every((square) => square != null)){
      return "It is a draw";
    }

    return `Next Player: ${isX ? "X" : "O"}`
  }

  function resetGame(){
    setBoard(Array(9).fill(null));
    setisX(true);
  }

  return (
    <>
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="w-full max-w-[400px] mx-5">
          <h1 className="font-bold text-white mb-10 text-center text-5xl">TicTacToe</h1>
          <div className={`text-center mb-6 ${getWinner(board) ? "text-2xl font-bold text-green-500 animate-bounce" : "text-xl text-white"}`}>
            {getGameStatus()}
          </div>

          <div className="grid grid-cols-3 gap-1 rounded-xl overflow-hidden mb-6">
            {board.map((square, index) => (
              <button key={index} onClick={()=>handleSquareClick(index)} className={`h-32 w-full bg-gray-700 rounded-md text-6xl font-light transition-colors duration-300 ${square === 'X' ? "text-red-500": "text-blue-400"}`}>
                {square}
              </button>
            ))}
          </div>

          <button className="w-full py-3 text-lg text-green-500 border rounded-2xl  hover:bg-gray-800 hover:cursor-pointer transition-colors duration-300" onClick={resetGame}> 
            New Game
          </button>
        </div>
      </div>
    </>
  )
}

export default App

import { useState } from 'react';

type Player = 'X' | 'O' | null;

function calculateWinner(squares: Player[]) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
}

const strikeStyles: Record<string, React.CSSProperties> = {
  '0,1,2': { top: '16%', left: '-5%', width: '110%' },
  '3,4,5': { top: '50%', left: '-5%', width: '110%' },
  '6,7,8': { top: '84%', left: '-5%', width: '110%' },
  '0,3,6': { left: '16%', top: '-5%', height: '110%', width: '8px' },
  '1,4,7': { left: '50%', top: '-5%', height: '110%', width: '8px' },
  '2,5,8': { left: '84%', top: '-5%', height: '110%', width: '8px' },
  '0,4,8': { top: '50%', left: '-10%', width: '120%', transform: 'rotate(45deg)' },
  '2,4,6': { top: '50%', left: '-10%', width: '120%', transform: 'rotate(-45deg)' },
};

function Square({ value, onClick, isWinningSquare }: { value: Player, onClick: () => void, isWinningSquare: boolean }) {

  const rotation = Math.random() * 4 - 2;

  return (
    <button
      className={`w-24 h-24 sm:w-32 sm:h-32 text-6xl sm:text-7xl flex items-center justify-center transition-all duration-200
        border-slate-800 focus:outline-none hover:bg-slate-100/50 relative
        ${isWinningSquare ? 'text-red-500 font-bold scale-110' : 'text-slate-800'}
      `}
      style={{ transform: `rotate(${rotation}deg)` }}
      onClick={onClick}
    >
      {value}
    </button>
  );
}

function App() {
  const [squares, setSquares] = useState<Player[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winInfo = calculateWinner(squares);
  const winner = winInfo?.winner;
  const winningLine = winInfo?.line || [];

  const isDraw = !winner && squares.every((square) => square !== null);

  let status;
  if (winner) {
    status = `Winner: ${winner} !`;
  } else if (isDraw) {
    status = 'Draw!';
  } else {
    status = `Player ${xIsNext ? 'X' : 'O'}'s turn`;
  }

  function handleClick(i: number) {
    if (squares[i] || winner) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-200/50 transform -rotate-1">
        <h1 className="text-6xl text-center mb-8 text-slate-800 font-bold tracking-wider transform rotate-1">
          Tic Tac Toe
        </h1>

        <div className="text-3xl text-center mb-6 text-slate-700 h-10 transform -rotate-1">
          {status}
        </div>

        <div className="relative w-fit mx-auto">
          {/* Hand-drawn grid lines */}
          <div className="absolute top-1/3 left-0 w-full h-[3px] bg-slate-800 rounded-full transform -rotate-1 opacity-80"></div>
          <div className="absolute top-2/3 left-0 w-full h-[3px] bg-slate-800 rounded-full transform rotate-1 opacity-80"></div>
          <div className="absolute left-1/3 top-0 h-full w-[3px] bg-slate-800 rounded-full transform rotate-1 opacity-80"></div>
          <div className="absolute left-2/3 top-0 h-full w-[3px] bg-slate-800 rounded-full transform -rotate-1 opacity-80"></div>

          <div className="grid grid-cols-3 gap-0 relative z-10">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Square
                key={i}
                value={squares[i]}
                onClick={() => handleClick(i)}
                isWinningSquare={winningLine.includes(i)}
              />
            ))}
          </div>

          {/* Strike-through line for win */}
          {winner && (
            <div
              className="absolute bg-red-500/80 rounded-full pointer-events-none transition-all duration-500 ease-out z-20"
              style={{
                height: '8px',
                ...strikeStyles[winningLine.join(',')],
              }}
            />
          )}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={resetGame}
            className="text-2xl px-6 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors transform rotate-1 shadow-lg hover:shadow-xl active:scale-95"
          >
            Restart Game
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

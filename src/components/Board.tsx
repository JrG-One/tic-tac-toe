import Square from './Square';
import { calculateWinner, type Player } from '../utils';

interface BoardProps {
    squares: Player[];
    onPlay: (nextSquares: Player[]) => void;
    xIsNext: boolean;
    winningLine: number[] | null;
}

export default function Board({ squares, onPlay, xIsNext, winningLine }: BoardProps) {
    function handleClick(i: number) {
        if (squares[i] || calculateWinner(squares).winner) {
            return;
        }
        const nextSquares = squares.slice();
        nextSquares[i] = xIsNext ? 'X' : 'O';
        onPlay(nextSquares);
    }

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            margin: '2rem 0'
        }}>
            {squares.map((square, i) => (
                <Square
                    key={i}
                    value={square}
                    onSquareClick={() => handleClick(i)}
                    isWinningSquare={winningLine?.includes(i) || false}
                />
            ))}
        </div>
    );
}

import { useState, useCallback, useEffect } from 'react';
import Board from './Board';
import { calculateWinner, type Player } from '../utils';
import { motion } from 'framer-motion';
import { RotateCcw, History as HistoryIcon, Trophy, User } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Game() {
    const [history, setHistory] = useState<Player[][]>([Array(9).fill(null)]);
    const [currentMove, setCurrentMove] = useState(0);
    const xIsNext = currentMove % 2 === 0;
    const currentSquares = history[currentMove];

    const { winner, line: winningLine } = calculateWinner(currentSquares);
    const isDraw = !winner && currentSquares.every(s => s !== null);

    useEffect(() => {
        if (winner) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#818cf8', '#f472b6', '#ffffff']
            });
        }
    }, [winner]);

    const handlePlay = useCallback((nextSquares: Player[]) => {
        try {
            const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
            setHistory(nextHistory);
            setCurrentMove(nextHistory.length - 1);
        } catch (error) {
            console.error("Game state error:", error);
            // In a real prod app, you might report this to Sentry
        }
    }, [history, currentMove]);

    const jumpTo = useCallback((nextMove: number) => {
        setCurrentMove(nextMove);
    }, []);

    const resetGame = useCallback(() => {
        setHistory([Array(9).fill(null)]);
        setCurrentMove(0);
    }, []);

    const status = winner
        ? `Winner: ${winner}`
        : isDraw
            ? "It's a Draw!"
            : `Next player: ${xIsNext ? 'X' : 'O'}`;

    return (
        <div className="game fade-in" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '2rem'
        }}>
            <div className="glass-card" style={{
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                maxWidth: '500px',
                width: '100%'
            }}>
                <motion.h1
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    style={{ marginBottom: '1.5rem', fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                >
                    Tic-Tac-Toe
                </motion.h1>

                <div className="status-badge" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '99px',
                    background: winner ? 'rgba(129, 140, 248, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    marginBottom: '1rem',
                    color: winner ? 'var(--accent-primary)' : 'var(--text-main)',
                    fontSize: '1.1rem',
                    fontWeight: '600'
                }}>
                    {winner ? <Trophy size={20} /> : <User size={20} />}
                    {status}
                </div>

                <Board
                    xIsNext={xIsNext}
                    squares={currentSquares}
                    onPlay={handlePlay}
                    winningLine={winningLine}
                />

                <div className="controls" style={{ display: 'flex', gap: '1rem', marginTop: '1rem', width: '100%' }}>
                    <button
                        onClick={resetGame}
                        style={{
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            padding: '0.75rem',
                            borderRadius: '12px',
                            border: 'none',
                            background: 'var(--accent-primary)',
                            color: 'white',
                            cursor: 'pointer',
                            fontWeight: '600',
                            transition: 'transform 0.2s'
                        }}
                    >
                        <RotateCcw size={18} /> Reset
                    </button>
                </div>
            </div>

            <div className="history-section" style={{ marginTop: '3rem', width: '100%', maxWidth: '500px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem', color: 'var(--text-dim)' }}>
                    <HistoryIcon size={20} />
                    <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>Move History</h3>
                </div>

                <div className="history-list" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                    gap: '10px'
                }}>
                    {history.map((_, move) => (
                        <button
                            key={move}
                            onClick={() => jumpTo(move)}
                            style={{
                                padding: '0.6rem',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                background: move === currentMove ? 'rgba(129, 140, 248, 0.2)' : 'rgba(255,255,255,0.03)',
                                color: move === currentMove ? 'var(--accent-primary)' : 'var(--text-dim)',
                                cursor: 'pointer',
                                fontSize: '0.85rem',
                                fontWeight: move === currentMove ? '700' : '400',
                                transition: 'all 0.2s'
                            }}
                        >
                            {move === 0 ? 'Game Start' : `Move #${move}`}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

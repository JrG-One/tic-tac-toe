import { motion } from 'framer-motion';
import { X, Circle } from 'lucide-react';

interface SquareProps {
    value: 'X' | 'O' | null;
    onSquareClick: () => void;
    isWinningSquare: boolean;
}

export default function Square({ value, onSquareClick, isWinningSquare }: SquareProps) {
    return (
        <motion.button
            className={`square ${isWinningSquare ? 'winning' : ''}`}
            whileHover={{ scale: 0.98, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onSquareClick}
            style={{
                width: '100px',
                height: '100px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                fontSize: '2.5rem',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                color: value === 'X' ? 'var(--accent-primary)' : 'var(--accent-secondary)',
                transition: 'all 0.3s ease',
                boxShadow: isWinningSquare ? '0 0 20px var(--accent-primary)' : 'none'
            }}
        >
            {value === 'X' && (
                <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }}>
                    <X size={48} strokeWidth={3} />
                </motion.div>
            )}
            {value === 'O' && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <Circle size={44} strokeWidth={3} />
                </motion.div>
            )}
        </motion.button>
    );
}

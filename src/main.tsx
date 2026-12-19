import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './localComponents/styles/sudoku.css';
import { SudokuPage } from './localComponents/pages/sudoku/SudokuPage';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <SudokuPage />
    </StrictMode>,
);

// **Input**
// ```text
board =
    [["5","3",".",".","7",".",".",".","."]
    ,["6",".",".","1","9","5",".",".","."]
    ,[".","9","8",".",".",".",".","6","."]
    ,["8",".",".",".","6",".",".",".","3"]
    ,["4",".",".","8",".","3",".",".","1"]
    ,["7",".",".",".","2",".",".",".","6"]
    ,[".","6",".",".",".",".","2","8","."]
    ,[".",".",".","4","1","9",".",".","5"]
    ,[".",".",".",".","8",".",".","7","9"]]

board2 =
    [["8","3",".",".","7",".",".",".","."]
    ,["6",".",".","1","9","5",".",".","."]
    ,[".","9","8",".",".",".",".","6","."]
    ,["8",".",".",".","6",".",".",".","3"]
    ,["4",".",".","8",".","3",".",".","1"]
    ,["7",".",".",".","2",".",".",".","6"]
    ,[".","6",".",".",".",".","2","8","."]
    ,[".",".",".","4","1","9",".",".","5"]
    ,[".",".",".",".","8",".",".","7","9"]]
// ```

// **Output**
// ```text
// true
// ```

/**
 * @param {character[][]} board
 * @return {boolean}
 */
var isValidSudoku = function(board) {
    const column = Array.from({length: 9}, () => new Set())
    const row = Array.from({length: 9}, () => new Set())
    const grid = Array.from({length: 3}, () => Array.from({length: 3}, () => new Set()))
    
    
    for(let i = 0; i < board.length; i++){
        for(let j = 0; j < board.length; j++){
            let num = board[i][j];
            if(num !== '.'){
                if(column[j].has(num) || row[i].has(num) || grid[Math.floor(i/3)][Math.floor(j/3)].has(num)){
                    return false
                }
                column[j].add(num);
                row[i].add(num);
                grid[Math.floor(i/3)][Math.floor(j/3)].add(num)
            }
        }
    }

    return true
};

console.log(isValidSudoku(board));
console.log(isValidSudoku(board2));
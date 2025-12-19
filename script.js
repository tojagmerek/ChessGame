const board = [];

for (let row = 0; row < 8; row++) {
    const currentRow = [];
    for (let column = 0; column < 8; column++) {
        currentRow.push(null);
    }
    board.push(currentRow);
}

function createPiece (type, color) {
    return {
        type: type,
        color: color,
        hasMoved: false
    };
}

for (let i=0; i<8; i++) {
    board[1][i] = createPiece("Pawn", "white");
}

function isPawnMoveLegal(fromRow, fromCol, toRow, toCol) {
    if (board[fromRow][fromCol] === null) return false;
    const piece = board[fromRow][fromCol];
    if (piece.type !== "Pawn") return false;
    if (fromCol !== toCol) return false;
    if (board[toRow][toCol] !== null) return false;
    if (piece.color === "white") {
        if(toRow === fromRow + 1) return true;
        else return false; }
    if (piece.color === "black") {
        if(toRow === fromRow - 1) return true;
        else return false; }
    return false
}

function movePiece(fromRow, fromCol, toRow, toCol) {
    if (fromRow < 0 || fromRow > 7 || 
        fromCol < 0 || fromCol > 7 || 
        toRow   < 0 || toRow   > 7 || 
        toCol   < 0 || toCol   > 7
    ) { return false; }
    if (board[fromRow][fromCol] == null) {
        return false; } 
    if (board[toRow][toCol] != null) {
        if (board[fromRow][fromCol].color==board[toRow][toCol].color) {
            return false; }}
    
    if (isPawnMoveLegal(fromRow, fromCol, toRow, toCol) === true) {
        const piece = board[fromRow][fromCol];
        board[toRow][toCol] = piece;
        board[fromRow][fromCol] = null;
        piece.hasMoved = true;
        return true; 
    } else return false;
}


console.log(movePiece(1,0,2,0))
console.log(movePiece(1,0,3,0))

console.log(board);
export function ship(length){
    const ship_size = length;
    let hit_amount = 0;
    let sunk = false;
    function hit(){
        hit_amount ++;
        return true;
    }
    function isSunk(){
        if (hit_amount === ship_size){
            sunk = true;
            return true;
        }
        return false;
    }
    return {hit, isSunk}
}
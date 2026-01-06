import { ship } from "./ship.js";
export function gameboard(){
    ///create a map of occupied coordinate key - ship
    ///create a set of corodiate keys for misses
    ///create a set of coordinate keys for hits
    let num_misses = 0;
    const occupied = new Map();
    const misses = new Set();
    const hits = new Set();
    const key = (a, b) => `${a},${b}`;
    const allShips = [];
    function place(x,y, length, direction){
        ///check to see if it can place horizontally or vertically
        if (direction === "horizontal"){
            if (checkHorizontal(x,y,length)){
                const new_ship = ship(length);
                allShips.push(new_ship);
                for (let pos = x; pos < x+length; pos++){
                    occupied.set(key(pos,y), new_ship);
                }
                return true;
            }
            
        }
        else if(direction === "vertical"){
            if (checkVertical(x,y,length)){
                const new_ship = ship(length);
                allShips.push(new_ship);
                for (let pos = y; pos < y+length; pos++){
                    occupied.set(key(x,pos), new_ship);
                }
                return true;
            }
            
        }
        else{
            return false;
        }
        }
        ///Horizontal Check
        function checkHorizontal(x,y,length){
            if (y >= 0 && y < 10){
                for (let i = x; i<x+length; i++){
                    if ( (i <0 || i >= 10) || (occupied.has(key(i,y)))){
                        return false;
                    }  
                }
                return true;
            }
            return false;
        }

        ///Vertical Check
        function checkVertical(x,y,length){
            if (x >= 0 && x <10 ){
                for (let i = y; i<y+length; i++){
                    if ( (i <0 || i >= 10) || (occupied.has(key(x,i)))){
                        return false;
                    }  
                }
                return true;
            }
            return false;
        }
            
    function receiveAttacks(x,y){
        ///determine if coordinates aattaack ship annd if it did send hit funnction to ship and if nnot track coorddinates
        const coordinates = key(x,y);
        if ((misses.has(coordinates)) || (hits.has(coordinates))){
            alert("Invalid");
            return false;
        }
        else if (occupied.has(coordinates)){
            const ship = occupied.get(coordinates);
            ship.hit();
            hits.add(coordinates);
            alert("Hit");
            return true;
        }
        else{
            misses.add(coordinates);
            alert("Miss");
            return true;
        }
    }
    ///checks to see if all ships are sunk
    function isAllHit(){
        for (const ship of allShips){
            if (!(ship.isSunk())){
                return false;
            }
        }
        return true;
    }
    return {place, isAllHit, receiveAttacks};
}
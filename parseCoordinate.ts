interface Coordinate{
    x :number,
    y:number
}

const point1 : Coordinate = {
    x : 9,
    y : 10
}

function parseCoordinate(point : Coordinate) : Coordinate{
   return {
     ... point
   }
}


import {PuzzleSolver} from './PuzzleSolver';
import {Point} from "../utility/Point";

export default class Day10Solver extends PuzzleSolver {
    pointElevationMap!: Map<Point, number>
    trailheads!: Array<Point>
    pointCache!: Map<Point, number>

    solvePart1(): string | number {
        return this.trailheads.map(this.calculateScore.bind(this)).reduce(this.sum)
    }


    calculateScore(trailhead: Point): number {
        const visited: Set<Point> = new Set<Point>()
        const pointQueue: Array<Point> = [trailhead]
        const trailEnds: Array<Point> = []
        while (pointQueue.length) {
            const current = pointQueue.pop()
            if (current && !visited.has(current)) { //could also check if this point is in the cache
                visited.add(current)
                if (this.pointElevationMap.get(current) === 9) {
                    trailEnds.push(current);
                    continue;
                }
                current.directlyAdjacent().filter(adj => this.pointElevationMap.get(adj) === (this.pointElevationMap.get(current) || 0) + 1 && !visited.has(adj)).forEach(adj => pointQueue.push(adj))
            }

        }

        return trailEnds.length

    }

    solvePart2(): string | number {
        return "Default solution to part 2";
    }

    processInput(input: string): void {
        this.pointElevationMap = new Map<Point, number>()
        this.trailheads = [];
        super.parseCharacterGrid(input, (elevation: string | number, point) => {
            elevation = Number(elevation)
            this.pointElevationMap.set(point, Number(elevation))
            if (!elevation) {
                this.trailheads.push(point)
            }
        })
    }
}

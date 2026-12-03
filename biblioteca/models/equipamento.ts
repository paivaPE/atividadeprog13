import { item } from "./item";

export class equipamento extends item {
    prazoemprestimo(): number {
        return 1;
    }
}

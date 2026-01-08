import { ASTNode } from './parser';
import { Opcode } from './opcodes';

export class Compiler {
    private bytecode: number[] = [];

    constructor(private readonly ast: ASTNode) {}

    public compile(): number[] {
        // Implementation will go here
        this.emit(Opcode.OP_RETURN);
        return this.bytecode;
    }

    private emit(opcode: Opcode): void {
        this.bytecode.push(opcode);
    }
}

import { Opcode } from './opcodes';

export class VM {
    private readonly bytecode: number[];
    private ip: number = 0;
    private stack: any[] = [];

    constructor(bytecode: number[]) {
        this.bytecode = bytecode;
    }

    public run(): any {
        while (this.ip < this.bytecode.length) {
            const opcode = this.readByte();
            switch (opcode) {
                case Opcode.OP_RETURN:
                    return this.pop();
            }
        }
    }

    private readByte(): number {
        return this.bytecode[this.ip++];
    }

    private push(value: any): void {
        this.stack.push(value);
    }

    private pop(): any {
        return this.stack.pop();
    }
}

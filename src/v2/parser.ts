import { Token } from './lexer';

export abstract class ASTNode {}

export class Program extends ASTNode {
    constructor(public body: ASTNode[]) {
        super();
    }
}

export class Parser {
    private readonly tokens: Token[];
    private position: number = 0;

    constructor(tokens: Token[]) {
        this.tokens = tokens;
    }

    public parse(): Program {
        // Implementation will go here
        return new Program([]);
    }
}

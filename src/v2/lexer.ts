export class Lexer {
    private readonly source: string;
    private position: number = 0;

    constructor(source: string) {
        this.source = source;
    }

    public lex(): Token[] {
        const tokens: Token[] = [];
        // Implementation will go here
        return tokens;
    }
}

export interface Token {
    type: TokenType;
    value: string;
}

export enum TokenType {
    // Keywords
    Function,
    If,
    Else,
    Let,

    // Literals
    Identifier,
    String,
    Number,

    // Operators
    Plus,
    Minus,
    Asterisk,
    Slash,
    Equals,
    EqualsEquals,

    // Punctuation
    LParen,
    RParen,
    LBrace,
    RBrace,
    Semicolon,

    // End of File
    EOF,
}

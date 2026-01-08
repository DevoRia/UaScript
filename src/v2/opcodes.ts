export enum Opcode {
    // Stack manipulation
    OP_CONSTANT,
    OP_POP,

    // Arithmetic operations
    OP_ADD,
    OP_SUBTRACT,
    OP_MULTIPLY,
    OP_DIVIDE,

    // Logical operations
    OP_TRUE,
    OP_FALSE,
    OP_EQUAL,
    OP_NOT_EQUAL,
    OP_GREATER,
    OP_LESS,

    // Control flow
    OP_JUMP,
    OP_JUMP_IF_FALSE,

    // Variable access
    OP_DEFINE_GLOBAL,
    OP_GET_GLOBAL,
    OP_SET_GLOBAL,

    // Return
    OP_RETURN,
}

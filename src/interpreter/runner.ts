import {compile} from "./interpreter";
import * as vm from 'vm';

export async function compileAndRunSource(source: string) {
  runSource(await compile(source));
}

export function runSource(source: string, options?: {
  timeout?: number;
  sandbox?: Record<string, any>;
}): void {
  const defaultTimeout = 5000;
  const timeout = options?.timeout || defaultTimeout;
  
  const sandbox = {
    console: console,
    setTimeout: setTimeout,
    setInterval: setInterval,
    clearTimeout: clearTimeout,
    clearInterval: clearInterval,
    Buffer: Buffer,
    Math: Math,
    Date: Date,
    JSON: JSON,
    ...options?.sandbox
  };
  
  const context = vm.createContext(sandbox);
  
  try {
    const script = new vm.Script(source, {
      timeout: timeout,
      filename: 'compiled.uas.js'
    });
    
    script.runInContext(context, {
      timeout: timeout,
      breakOnSigint: true
    });
  } catch (error: any) {
    if (error.code === 'ERR_SCRIPT_EXECUTION_TIMEOUT') {
      throw new Error('Script execution timeout');
    }
    throw error;
  }
}
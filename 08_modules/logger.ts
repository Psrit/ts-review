/**
 * Logger 模块 - 供 08_modules/index.ts 导入演示
 */

export enum LogLevel {
  Debug = 0,
  Info  = 1,
  Warn  = 2,
  Error = 3,
}

export default class Logger {
  constructor(
    private readonly prefix: string,
    private readonly minLevel: LogLevel = LogLevel.Info
  ) {}

  private log(level: LogLevel, label: string, message: string): void {
    if (level < this.minLevel) return;
    const time = new Date().toISOString().slice(11, 19);
    console.log(`[${time}] [${label}] [${this.prefix}] ${message}`);
  }

  debug(msg: string): void { this.log(LogLevel.Debug, "DEBUG", msg); }
  info(msg: string): void  { this.log(LogLevel.Info,  "INFO ", msg); }
  warn(msg: string): void  { this.log(LogLevel.Warn,  "WARN ", msg); }
  error(msg: string): void { this.log(LogLevel.Error, "ERROR", msg); }
}

import { LoggerService, Injectable } from '@nestjs/common';

type LogMessage = string | number | boolean | object | Error | undefined;
type LogParams = LogMessage[];

@Injectable()
export class JsonLogger implements LoggerService {
  formatMessage(level: string, message: LogMessage, ...optionalParams: LogParams) {
    return JSON.stringify({ level, message, optionalParams });
  }

  /**
   * Уровень log
   */

  log(message: LogMessage, ...optionalParams: LogParams) {
    console.log(this.formatMessage('log', message, ...optionalParams));
  }
  /**
   * Уровень error
   */
  error(message: LogMessage, ...optionalParams: LogParams) {
    console.error(this.formatMessage('error', message, ...optionalParams));
  }
  /**
   * Уровень warn
   */
  warn(message: LogMessage, ...optionalParams: LogParams) {
    console.warn(this.formatMessage('warn', message, ...optionalParams));
  }

  /**
   * Уровень debug
   */
  debug(message: LogMessage, ...optionalParams: LogParams) {
    console.debug(this.formatMessage('debug', message, ...optionalParams));
  }
  /**
   * Уровень verbose
   */
  verbose(message: LogMessage, ...optionalParams: LogParams) {
    console.log(this.formatMessage('verbose', message, ...optionalParams));
  }
}

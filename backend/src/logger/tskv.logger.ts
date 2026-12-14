import { LoggerService, Injectable } from '@nestjs/common';

type LogValue = string | number | boolean | null | undefined | object | Error;

@Injectable()
export class TskvLogger implements LoggerService {
  private formatMessage(level: string, message: LogValue, ...optionalParams: LogValue[]) {
    const params = optionalParams
      .map((param, index) => `param${index}=${param}`)
      .join('\t');
    return `level=${level}\tmessage=${message}\t${params}`;
  }

  log(message: LogValue, ...optionalParams: LogValue[]) {
    console.log(this.formatMessage('log', message, ...optionalParams));
  }

  error(message: LogValue, ...optionalParams: LogValue[]) {
    console.error(this.formatMessage('error', message, ...optionalParams));
  }

  warn(message: LogValue, ...optionalParams: LogValue[]) {
    console.warn(this.formatMessage('warn', message, ...optionalParams));
  }

  debug(message: LogValue, ...optionalParams: LogValue[]) {
    console.debug(this.formatMessage('debug', message, ...optionalParams));
  }

  verbose(message: LogValue, ...optionalParams: LogValue[]) {
    console.log(this.formatMessage('verbose', message, ...optionalParams));
  }
}

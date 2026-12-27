import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import { Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const status = exception.getStatus();
    const detail = exception.getResponse();
    response.status(status).json({
      statusCode: status,
      message: typeof detail === 'string' ? detail : (detail as { message?: string | string[] }).message,
      timestamp: new Date().toISOString(),
    });
  }
}

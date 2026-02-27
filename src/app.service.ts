import { Get, Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  @Get('/turma')
    getTurma(): string {
      return 'Testando outra rota';
    }
}
// serve para definir as regras de negócio da aplicação, ou seja, é onde ficam as funções que serão chamadas pelos controllers.
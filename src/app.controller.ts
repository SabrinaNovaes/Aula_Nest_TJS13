import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/turma')
  getTurma(): string {
    return 'Testando outra rota';
  }
}

// controller é responsável por receber as requisições, processar os dados e retornar uma resposta. Ele é o ponto de entrada do aplicativo, ou seja, é onde as rotas são definidas e onde as funções do serviço são chamadas. 
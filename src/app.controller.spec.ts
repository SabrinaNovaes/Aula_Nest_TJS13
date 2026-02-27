import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { describe, it } from 'node:test';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });
});

// teste para verificar se o método getHello do AppController retorna a string "Hello World!" como esperada. O teste é criado usando o Jest, que é um framework de teste para JavaScript e Typescript. O teste é organizado em blocos describe e it, onde describe é usado para agrupar testes relacionados e it é usado para definir um teste específico. 

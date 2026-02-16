import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hey thats the nest js Assesment  do itusing best practices !';
  }
}

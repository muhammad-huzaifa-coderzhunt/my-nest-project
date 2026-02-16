import {
  Injectable,
  ConflictException,
  NotFoundException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from './entity/user.entity';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/updateUser.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private usersRepository: Repository<Users>,
  ) {}

  
  async create(createUserDto: CreateUserDto): Promise<Users> {
    const { email, password, fullName } = createUserDto;

  
    const existingUser = await this.usersRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('Email is already in use');
    }

    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = this.usersRepository.create({
      email,
      fullName,
      password: hashedPassword,
    });

    return this.usersRepository.save(user);
  }

  
  async findAll(): Promise<Omit<Users, 'password'>[]> {
    return this.usersRepository.find({
      select: ['id', 'email', 'fullName', 'createdAt', 'updatedAt'],
    });
  }


  async findOne(id: number): Promise<Omit<Users, 'password'> | null> {
    const user = await this.usersRepository.findOne({
      where: { id },
      select: ['id', 'email', 'fullName', 'createdAt', 'updatedAt'],
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }


  async update(id: number, updateUserDto: UpdateUserDto): Promise<Omit<Users, 'password'>> {
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

   
    if (updateUserDto.password) {
      const salt = await bcrypt.genSalt(10);
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, salt);
    }


    Object.assign(user, updateUserDto);

    const updated = await this.usersRepository.save(user);

  
    const { password, ...result } = updated;
    return result;
  }


}
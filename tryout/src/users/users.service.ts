import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
    private users: User[] = [];
    private currentId = 1;

    findAll(): Omit<User, 'password'>[] {
        return this.users.map(({ password, ...user }) => user);
    }

    findOne(id: number): Omit<User, 'password'> {
        const user = this.users.find((u) => u.id === id);
        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        const { password, ...result } = user;
        return result;
    }

    findByEmail(email: string): User | undefined {
        return this.users.find((u) => u.email === email);
    }

    findByIdWithPassword(id: number): User | undefined {
        return this.users.find((u) => u.id === id);
    }

    create(createUserDto: CreateUserDto): User {
        // Check if email already exists
        const existingUser = this.findByEmail(createUserDto.email);
        if (existingUser) {
            throw new ConflictException('Email already exists');
        }

        const user: User = {
            id: this.currentId++,
            ...createUserDto,
            createdAt: new Date(),
        };
        this.users.push(user);
        return user;
    }

    update(id: number, updateUserDto: UpdateUserDto): Omit<User, 'password'> {
        const user = this.users.find((u) => u.id === id);
        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }

        // Check email uniqueness if email is being updated
        if (updateUserDto.email && updateUserDto.email !== user.email) {
            const existingUser = this.findByEmail(updateUserDto.email);
            if (existingUser) {
                throw new ConflictException('Email already exists');
            }
        }

        Object.assign(user, updateUserDto);
        const { password, ...result } = user;
        return result;
    }

    remove(id: number): void {
        const index = this.users.findIndex((u) => u.id === id);
        if (index === -1) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        this.users.splice(index, 1);
    }
}

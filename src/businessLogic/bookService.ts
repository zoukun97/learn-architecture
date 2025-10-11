import type { BookRepositoryInterface } from "../dataAccess/bookRepositoryInterface.ts";
import type { Book } from "../generated/prisma/index.js";
import type { BookServiceInterface } from "./bookServiceInterface.ts";

export class BookService implements BookServiceInterface {
  constructor(private readonly bookRepository: BookRepositoryInterface) {}

  async add(title: string): Promise<Book> {
    return await this.bookRepository.create(title);
  }

  async findById(id: string): Promise<Book | null> {
    return await this.bookRepository.findById(id);
  }
}
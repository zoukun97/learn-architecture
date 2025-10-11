import express from 'express';
import { BookController } from './presentation/bookController.ts';
import { PrismaBookRepository } from './dataAccess/prismaBookRepository.ts';
import { BookService } from './businessLogic/bookService.ts';

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

const bookRepository = new PrismaBookRepository();
const bookService = new BookService(bookRepository);
const bookController = new BookController(bookService);

app.post('/books', bookController.add.bind(bookController));
app.get('/books/:id', bookController.findById.bind(bookController));

app.get('/', (req, res) => {
  res.json({message: 'Hello world'});
});

app.listen(PORT, () => {console.log('Server is running')});

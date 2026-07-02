import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
prisma.product.findMany()
    .then(r => console.log('WORKED', r))
    .catch(console.error);

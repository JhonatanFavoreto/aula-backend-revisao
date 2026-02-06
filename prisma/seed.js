import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

await prisma.food.createMany({
    data: [
      {
        name: 'Hambúrguer Artesanal',
        description: 'Pão brioche, blend de 180g, queijo cheddar e bacon crocante.',
        price: 35.90,
        category: 'Prato Principal',
        available: true,
      },
      {
        name: 'Batata Rústica',
        description: 'Porção de batatas fritas com alecrim e páprica defumada.',
        price: 22.00,
        category: 'Entrada',
        available: true,
      },
      {
        name: 'Petit Gâteau',
        description: 'Bolo de chocolate recheado acompanhado de sorvete de baunilha.',
        price: 28.50,
        category: 'Sobremesa',
        available: true,
      },
      {
        name: 'Suco de Laranja 500ml',
        description: 'Suco natural feito na hora, sem adição de açúcar.',
        price: 12.00,
        category: 'Bebida',
        available: true,
      },
      {
        name: 'Risoto de Funghi',
        description: 'Arroz arbóreo, mix de cogumelos e parmesão italiano.',
        price: 54.00,
        category: 'Prato Principal',
        available: false, // Exemplo de item indisponível
      },
    ],
  });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
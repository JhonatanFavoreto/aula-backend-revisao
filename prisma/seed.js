import 'dotenv/config';
import { PrismaClient, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.createMany({
    data: [
      {
        name: 'Hambúrguer Artesanal',
        description: 'Pão brioche, blend de 180g, queijo cheddar e bacon crocante.',
        price: new Prisma.Decimal('35.90'),
        category: 'Prato Principal',
        available: true,
      },
      {
        name: 'Batata Rústica',
        description: 'Porção de batatas fritas com alecrim e páprica defumada.',
        price: new Prisma.Decimal('22.00'),
        category: 'Entrada',
        available: true,
      },
      {
        name: 'Petit Gâteau',
        description: 'Bolo de chocolate recheado acompanhado de sorvete de baunilha.',
        price: new Prisma.Decimal('28.50'),
        category: 'Sobremesa',
        available: true,
      },
      {
        name: 'Suco de Laranja 500ml',
        description: 'Suco natural feito na hora, sem adição de açúcar.',
        price: new Prisma.Decimal('12.00'),
        category: 'Bebida',
        available: true,
      },
      {
        name: 'Risoto de Funghi',
        description: 'Arroz arbóreo, mix de cogumelos e parmesão italiano.',
        price: new Prisma.Decimal('54.00'),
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
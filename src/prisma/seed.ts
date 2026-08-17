import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

const manufacturers = [
  { name: 'Mahindra', slug: 'mahindra' },
  { name: 'Tata', slug: 'tata' },
  { name: 'Maruti Suzuki', slug: 'maruti-suzuki' },
  { name: 'Ashok Leyland', slug: 'ashok-leyland' },
  { name: 'Eicher', slug: 'eicher' },
  { name: 'SML Isuzu', slug: 'sml-isuzu' },
  { name: 'JCB', slug: 'jcb' },
  { name: 'Exide', slug: 'exide' }
]

const products = [
  {
    sku: 'GSP-P-001',
    name: 'Water Pump - Mahindra Bolero',
    partNumber: 'WP-001',
    oemNumber: 'OEM-1234',
    brand: 'Mahindra',
    mrp: 2500,
    sellingPrice: 2200,
    stockQty: 12
  },
  {
    sku: 'GSP-P-002',
    name: 'Air Filter - Tata 407',
    partNumber: 'AF-407',
    oemNumber: 'OEM-2201',
    brand: 'Tata',
    mrp: 450,
    sellingPrice: 399,
    stockQty: 50
  },
  {
    sku: 'GSP-P-003',
    name: 'Battery Exide 100Ah',
    partNumber: 'EX-100',
    oemNumber: 'OEM-EX100',
    brand: 'Exide',
    mrp: 9000,
    sellingPrice: 8200,
    stockQty: 20
  },
  {
    sku: 'GSP-P-004',
    name: 'Hydraulic Pump - JCB',
    partNumber: 'HP-JCB-01',
    oemNumber: 'OEM-JCB-900',
    brand: 'JCB',
    mrp: 15000,
    sellingPrice: 13500,
    stockQty: 5
  },
  {
    sku: 'GSP-P-005',
    name: 'Timing Belt - Maruti Alto',
    partNumber: 'TB-MA-001',
    oemNumber: 'OEM-MA-501',
    brand: 'Maruti Suzuki',
    mrp: 1200,
    sellingPrice: 1050,
    stockQty: 40
  },
  {
    sku: 'GSP-P-006',
    name: 'Bearing 6204',
    partNumber: 'BR-6204',
    oemNumber: 'OEM-BR6204',
    brand: 'Generic',
    mrp: 250,
    sellingPrice: 220,
    stockQty: 200
  },
  {
    sku: 'GSP-P-007',
    name: 'Engine Oil 15W-40 4L (Castrol)',
    partNumber: 'EO-C15W40-4L',
    oemNumber: 'OEM-CAST-104',
    brand: 'Castrol',
    mrp: 2200,
    sellingPrice: 1999,
    stockQty: 80
  },
  {
    sku: 'GSP-P-008',
    name: 'Starter Motor - Tata',
    partNumber: 'SM-TATA-01',
    oemNumber: 'OEM-ST-302',
    brand: 'Tata',
    mrp: 4200,
    sellingPrice: 3750,
    stockQty: 7
  },
  {
    sku: 'GSP-P-009',
    name: 'Tyre 7.50-16 (Commercial)',
    partNumber: 'TY-750-16',
    oemNumber: 'OEM-TY75016',
    brand: 'Mrf',
    mrp: 6500,
    sellingPrice: 5999,
    stockQty: 25
  },
  {
    sku: 'GSP-P-010',
    name: 'Fuel Pump - Common Rail',
    partNumber: 'FP-CR-01',
    oemNumber: 'OEM-FPCR-11',
    brand: 'Bosch',
    mrp: 7200,
    sellingPrice: 6850,
    stockQty: 15
  }
]

async function main() {
  console.log('Seeding manufacturers...')
  for (const m of manufacturers) {
    await prisma.manufacturer.upsert({
      where: { name: m.name },
      update: {},
      create: { name: m.name, slug: m.slug }
    })
  }

  console.log('Seeding products...')
  for (const p of products) {
    await prisma.product.upsert({
      where: { sku: p.sku },
      update: {
        name: p.name,
        partNumber: p.partNumber,
        oemNumber: p.oemNumber,
        brand: p.brand,
        mrp: p.mrp,
        sellingPrice: p.sellingPrice,
        stockQty: p.stockQty
      },
      create: {
        sku: p.sku,
        name: p.name,
        partNumber: p.partNumber,
        oemNumber: p.oemNumber,
        brand: p.brand,
        mrp: p.mrp,
        sellingPrice: p.sellingPrice,
        stockQty: p.stockQty
      }
    })
  }

  const adminEmail = process.env.ADMIN_INITIAL_EMAIL || 'admin@gsparebharat.local'
  const adminPass = process.env.ADMIN_INITIAL_PASSWORD || 'changeme'
  const hash = await bcrypt.hash(adminPass, 10)

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, passwordHash: hash, displayName: 'Admin' }
  })

  console.log('Seeding completed.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

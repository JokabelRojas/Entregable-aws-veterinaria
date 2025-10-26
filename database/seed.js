import { fakerES_MX as faker } from "@faker-js/faker";
import { createClient } from "@supabase/supabase-js";

// Configuración directa sin dotenv
const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error("❌ Faltan las variables VITE_SUPABASE_URL o SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

const pagos = ["pendiente", "pagado", "cancelado"];
const productosDisponibles = [
  "Comida para perro",
  "Croquetas para gato",
  "Juguete mordedor",
  "Shampoo hipoalergénico",
  "Collar ajustable",
  "Antipulgas",
  "Transportadora pequeña",
  "Toallitas húmedas",
  "Hueso de juguete",
  "Arena para gato"
];

const seedVentas = async (num) => {
  try {
    console.log(`🔄 Insertando ${num} ventas de veterinaria...`);

    const ventas = Array.from({ length: num }, () => {
      const fechaAleatoria = faker.date.between({
        from: new Date(new Date().setFullYear(new Date().getFullYear() - 1)), // hace 1 año
        to: new Date()
      });

      const productosVendidos = faker.helpers.arrayElements(productosDisponibles, { min: 1, max: 4 });

      const total = productosVendidos.length * faker.number.float({ min: 10, max: 100, precision: 0.01 });

      return {
        cliente: faker.person.fullName(),
        fecha: fechaAleatoria.toISOString().split("T")[0],
        pago: faker.helpers.arrayElement(pagos),
        productos: productosVendidos,
        total
      };
    });

    const { data, error } = await supabase
      .from("ventas")
      .insert(ventas)
      .select("id");

    if (error) throw error;

    console.log(`✅ ${data.length} ventas insertadas correctamente.`);
  } catch (error) {
    console.error(`🚨 Error al insertar ventas: ${error.message}`);
    process.exit(1);
  }
};

const numRegistros = 150;
seedVentas(numRegistros);

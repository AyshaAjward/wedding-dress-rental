// Seed sample catalog data for first-time local deployments.
// This script is executed automatically by the MongoDB container on first DB initialization.
// Each service uses its own isolated database (auth_db, product_db, cart_db).

const demoUserId = ObjectId("64f100000000000000000001");

const buildEmptyCart = () => {
  const cart = {};
  for (let index = 0; index < 300; index += 1) {
    cart[index] = 0;
  }
  return cart;
};

// ── Product Service database ──────────────────────────────────────────────────
db = db.getSiblingDB("product_db");

if (db.products.countDocuments() === 0) {
  db.products.insertMany([
    {
      id: 1,
      name: "Ivory Ball Gown - Classic Lace",
      description:
        "Full-length rental gown with lace bodice and layered tulle skirt.",
      image:
        "https://dy9ihb9itgy3g.cloudfront.net/products/13165/y3235/y3235_ivory_a.webp",
      category: "women",
      new_Price: "1200",
      old_Price: "1600",
      available: true,
      date: new Date(),
    },
    {
      id: 2,
      name: "Champagne Mermaid Dress",
      description:
        "Elegant fitted silhouette with satin finish for evening weddings.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMKoJfJ7DuxiD--I_7K7GNNPGNIyoJMvWEyg&s",
      category: "women",
      new_Price: "980",
      old_Price: "1350",
      available: true,
      date: new Date(),
    },
    {
      id: 3,
      name: "Pearl Embellished A-Line",
      description:
        "Soft ivory A-line gown with pearl details and detachable train.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8TD4HKT6NE69T9JeJvSjZNO9Kdt-GGG4yEA&s",
      category: "women",
      new_Price: "1100",
      old_Price: "1450",
      available: true,
      date: new Date(),
    },
    {
      id: 4,
      name: "Minimal Satin Bridal Dress",
      description:
        "Modern minimalist bridal look with square neckline and low back.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9x9FWCRts-3oMrTrBr0M5soWliJfFxrtXVA&s",
      category: "women",
      new_Price: "890",
      old_Price: "1200",
      available: true,
      date: new Date(),
    },
    {
      id: 5,
      name: "Royal Veil Premium Set",
      description:
        "Premium rental package with matching veil and hand embroidery.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ2EUOcZf611LK5fFDY1sxSgtYAL6V47-Qgg&s",
      category: "women",
      new_Price: "1500",
      old_Price: "1990",
      available: true,
      date: new Date(),
    },
    {
      id: 6,
      name: "Garden Ceremony Off-Shoulder",
      description:
        "Lightweight off-shoulder dress ideal for outdoor and daytime weddings.",
      image:
        "https://www.haremsbrides.com/cdn/shop/files/Evea_800x.jpg?v=1732650438",
      category: "women",
      new_Price: "760",
      old_Price: "1090",
      available: true,
      date: new Date(),
    },
    {
      id: 7,
      name: "Classic Black Tuxedo",
      description:
        "Tailored black tuxedo rental with satin lapel for formal evening weddings.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3zOJqtk9v060T47nK-SYH0LO8rGSOpu4ApQ&s",
      category: "men",
      new_Price: "690",
      old_Price: "980",
      available: true,
      date: new Date(),
    },
    {
      id: 8,
      name: "Ivory Wedding Sherwani",
      description:
        "Premium embroidered sherwani set for groom and reception ceremonies.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqTnIBkLW7-5Om_1SmyE_Itz9RI2vshwba2Q&s",
      category: "men",
      new_Price: "820",
      old_Price: "1150",
      available: true,
      date: new Date(),
    },
    {
      id: 9,
      name: "Charcoal Three-Piece Suit",
      description:
        "Modern three-piece rental suit with vest, ideal for wedding receptions.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0Grg6YPz1mghYwgvexcRqyTjBJnWNR-XrGw&s",
      category: "men",
      new_Price: "610",
      old_Price: "900",
      available: true,
      date: new Date(),
    },
    {
      id: 10,
      name: "Princess Flower Girl Dress",
      description:
        "Soft tulle flower-girl dress with lace bodice and satin ribbon belt.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTiC7TqMB9QUyIODD9gK5q_jbiCCFJoePIGw&s",
      category: "kid",
      new_Price: "240",
      old_Price: "360",
      available: true,
      date: new Date(),
    },
    {
      id: 11,
      name: "Boys Formal Wedding Suit",
      description:
        "Two-piece boys suit rental with bow tie for ring bearer and events.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQqy_-vEDShxCrDD5CD3Kk08bCyZzLXwhyOA&s",
      category: "kid",
      new_Price: "220",
      old_Price: "330",
      available: true,
      date: new Date(),
    },
    {
      id: 12,
      name: "Kids Ceremony Gown",
      description:
        "Elegant kids party gown rental with layered net and pearl accents.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4PObbCmZX1zjP3pOy_DVBWN7w-G1rJnD4VA&s",
      category: "kid",
      new_Price: "260",
      old_Price: "390",
      available: true,
      date: new Date(),
    },
  ]);

  print("Seeded products collection with sample rental catalog.");
} else {
  print("Products collection already has data. Skipping seed.");
}

// ── Auth Service database ───────────────────────────────────────────────────
db = db.getSiblingDB("auth_db");

if (db.userauths.countDocuments({ email: "demo@weddingrentals.local" }) === 0) {
  db.userauths.insertOne({
    _id: demoUserId,
    name: "Demo User",
    email: "demo@weddingrentals.local",
    password: "$2a$10$OVnget6m3hhL0zsYj.AveOJA9YSyq8JDES6eSxIbCAas74exBnzki",
    date: new Date(),
  });

  print("Seeded demo user account.");
} else {
  print("Demo user already exists. Skipping user seed.");
}

// ── Cart Service database ───────────────────────────────────────────────────
db = db.getSiblingDB("cart_db");

if (db.carts.countDocuments({ userId: demoUserId.str }) === 0) {
  db.carts.insertOne({
    userId: demoUserId.str,
    cartData: buildEmptyCart(),
    date: new Date(),
  });

  print("Seeded empty cart for demo user.");
} else {
  print("Demo user cart already exists. Skipping cart seed.");
}

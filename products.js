import { API_URL, PROJECT_KEY } from './src/services/api.js'

const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2YTFmNzY2OWRiMmU3MWY1OGI2MGQ5M2UiLCJlbWFpbCI6InRlc3RAdGVzdC5jb20iLCJwcm9qZWN0S2V5IjoicmFyZWJlYXV0eSIsImlhdCI6MTc4MTA0MzU3MCwiZXhwIjoxNzgxNjQ4MzcwfQ.kJfPuINeHa1c_ph1Qz61vZ429niXDAluAtdqNDXOfg8'

const products = [
  { id: 1, image: "https://www.rarebeauty.com/cdn/shop/files/ECOMM-SP-LIQUID-BLUSH-MATTE-BLISS.jpg?v=1727895258", name: "Soft Pinch Liquid Blush", description: "Shade Bliss", price: 25, category: "Face" },
  { id: 8, image: "https://www.rarebeauty.com/cdn/shop/files/ECOMM-AWAKEN-CONFIDENCE-BODY-CREAM-CLOSED.jpg?v=1762299285", name: "Bouncy Body Cream", description: "Awaken Confidence", price: 36, category: "Body" },
  { id: 2, image: "https://www.rarebeauty.com/cdn/shop/files/SU26-ECOMM-TTM-MATTE-FOUNDATION-SHADE-9.jpg?v=1773356513", name: "Natural Matte Foundation", description: "Shade Light Neutral", price: 38, category: "Face" },
  { id: 3, image: "https://www.rarebeauty.com/cdn/shop/files/ECOMM-WW-POWDER-BRONZER-SUMMER-FEELS.jpg?v=1767661488", name: "Matte Powder Bronzer", description: "Shade Summer Feels", price: 30, category: "Face" },
  { id: 4, image: "https://www.rarebeauty.com/cdn/shop/products/Bronzer-Stick-Power-Boost-SKU.jpg?v=1762276084", name: "Effortless Bronzer Stick", description: "Shade Power Boost", price: 30, category: "Face" },
  { id: 5, image: "https://www.rarebeauty.com/cdn/shop/files/ECOMM-PL-LIQUID-LUMINIZER-ENLIGHTEN-1440x1952.jpg?v=1762283296", name: "Light Liquid Luminizer", description: "Shade Enlighten", price: 28, category: "Face" },
  { id: 6, image: "https://www.rarebeauty.com/cdn/shop/files/ECOMM-SOFT-TOUCH-BLENDING-SPONGE.jpg?v=1773450060", name: "Makeup Blending Sponge", description: "Burgundy", price: 15, category: "Face" },
  { id: 7, image: "https://www.rarebeauty.com/cdn/shop/files/ECOMM-FEEL-SEEN-BODY-HAIR-MIST-CLOSED.jpg?v=1764623100", name: "Body & Hair Fragrance Mist", description: "Feel Seen", price: 28, category: "Body" },
  { id: 9, image: "https://www.rarebeauty.com/cdn/shop/files/FIND-COMFORT-EXFOLIATING-BODY-WASH-ECOMM.jpg?v=1762294840", name: "Exfoliating Body Wash", description: "Find Comfort", price: 24, category: "Body" },
  { id: 10, image: "https://www.rarebeauty.com/cdn/shop/files/find-comfort-body-lotion-closed-1440x1952.jpg?v=1762289702", name: "Hydrating Body Lotion", description: "Find Comfort", price: 28, category: "Body" },
  { id: 11, image: "https://www.rarebeauty.com/cdn/shop/files/find-comfort-hand-cream-closed-1440x1952.jpg?v=1762289702", name: "Hydrating Hand Cream", description: "Find Comfort", price: 18, category: "Body" },
  { id: 12, image: "https://www.rarebeauty.com/cdn/shop/files/ECOMM-FEEL-SEEN-BODY-OIL-CLOSED.jpg?v=1764626674", name: "Hydrating Body Mousse", description: "Feel Seen", price: 30, category: "Body" },
  { id: 13, image: "https://www.rarebeauty.com/cdn/shop/files/ECOMM-ESSENTIAL-NEUTRALS-EYESHADOW-PALETTE.jpg?v=1771959603", name: "Eyeshadow Palette", description: "Essential Neutrals", price: 30, category: "Eye" },
  { id: 14, image: "https://www.rarebeauty.com/cdn/shop/products/Full-Size-Mascara-Open-SKU.jpg?v=1762274172", name: "Volumizing Mascara", description: "Black", price: 24, category: "Eye" },
  { id: 15, image: "https://www.rarebeauty.com/cdn/shop/files/all-of-the-above-eyeshadow-stick-well-being-1440x1952.jpg?v=1762287309", name: "Weightless Eyeshadow Stick", description: "Shade Well-Being", price: 22, category: "Eye" },
  { id: 16, image: "https://www.rarebeauty.com/cdn/shop/products/LIQUID_LINER-SKU-1.jpg?v=1762200389", name: "Matte Liquid Liner", description: "Black", price: 22, category: "Eye" },
  { id: 17, image: "https://www.rarebeauty.com/cdn/shop/files/perfect-strokes-gel-liner-true-black-1440x1952.jpg?v=1762287309", name: "Longwear Gel Eyeliner", description: "True Black", price: 21, category: "Eye" },
  { id: 18, image: "https://cdn.shopify.com/s/files/1/0314/1143/7703/products/Liquid-Eyeshadow-NearlyNeutral-SKU.jpg?v=1762269533", name: "Liquid Eyeshadow", description: "Shade Nearly Neutral", price: 20, category: "Eye" },
  { id: 19, image: "https://www.rarebeauty.com/cdn/shop/products/soft-pinch-tinted-lip-oil-hope-1440x1952.jpg?v=1679094432", name: "Soft Pinch Tinted Lip Oil", description: "Shade Hope", price: 24, category: "Lip" },
  { id: 20, image: "https://www.rarebeauty.com/cdn/shop/products/kind-words-matte-lipstick-talented.jpg?v=1762280633", name: "Matte Lipstick", description: "Shade Talented", price: 20, category: "Lip" },
  { id: 21, image: "https://www.rarebeauty.com/cdn/shop/files/ECOMM-FC-LIP-BUTTER-EASYGOING-OPEN.jpg?v=1764718812", name: "Find Comfort Lip Butter", description: "Shade Loved", price: 18, category: "Lip" },
  { id: 22, image: "https://www.rarebeauty.com/cdn/shop/files/ECOMM-POSITIVE-LIGHT-LUMINIZING-LIP-GLOSS-DAZZLE.jpg?v=1762303835", name: "Luminizing Lip Gloss", description: "Shade Dazzle", price: 20, category: "Lip" },
  { id: 23, image: "https://www.rarebeauty.com/cdn/shop/products/kind-words-matte-lip-liner-creative-open.jpg?v=1655865447", name: "Matte Lip Liner", description: "Shade Talented", price: 18, category: "Lip" },
  { id: 24, image: "https://cdn.shopify.com/s/files/1/0314/1143/7703/products/Glossy-Lip-Balm-NearlyNeutral-SKU.jpg?v=1762269531", name: "Glossy Lip Balm", description: "Shade Nearly Neutral", price: 20, category: "Lip" },
]


const uploadProducts = async () => {
  console.log(`Subiendo ${products.length} productos...\n`)

  for (const product of products) {
    try {
      const { id, ...body } = product
      const response = await fetch(`${API_URL}/api/productos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-project-key': PROJECT_KEY,
          'Authorization': `Bearer ${TOKEN}`,
        },
        body: JSON.stringify(body),
      })

      const text = await response.text()
      const data = text ? JSON.parse(text) : null

      if (!response.ok) throw new Error(data?.error || 'Error')

      console.log(`✅ [${product.id}] ${product.name}`)
    } catch (error) {
      console.error(`❌ [${product.id}] ${product.name}: ${error.message}`)
    }
  }

  console.log('\nListo!')
}

uploadProducts()
export interface FaceAnalysis {
  faceShape: string
  confidence: number
}

const haircutDatabase: Record<string, any[]> = {
  oval: [
    {
      name: 'Classic Undercut',
      description: 'Timeless style with short sides and longer top. Perfect for oval faces.',
      style: 'Short sides faded to 1-2mm, 3-4 inches on top with slight taper',
      difficulty: 'Easy',
      maintenance: 'Trim every 3-4 weeks',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd77c59?w=400&h=400&fit=crop',
      tags: ['Modern', 'Versatile', 'Professional'],
    },
    {
      name: 'Textured Crop',
      description: 'Messy, textured top with clean faded sides. Great for casual looks.',
      style: 'Faded sides at 0.5-1mm, textured top 2-3 inches',
      difficulty: 'Moderate',
      maintenance: 'Trim every 4-5 weeks, needs styling product',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      tags: ['Casual', 'Textured', 'Trendy'],
    },
    {
      name: 'Pompadour',
      description: 'Voluminous top swept back. Sophisticated and bold.',
      style: 'Short tapered sides, longer voluminous top 4-5 inches',
      difficulty: 'Complex',
      maintenance: 'Trim every 3-4 weeks, requires pomade/gel',
      image: 'https://images.unsplash.com/photo-1506755855726-117f66cf1e2d?w=400&h=400&fit=crop',
      tags: ['Sophisticated', 'Voluminous', 'Statement'],
    },
  ],
  round: [
    {
      name: 'Crew Cut',
      description: 'Short all over with slight length on top. Balances round faces.',
      style: '1-2 inches all over with slight fade on sides',
      difficulty: 'Easy',
      maintenance: 'Trim every 4-6 weeks',
      image: 'https://images.unsplash.com/photo-1578090245379-d27f44a47da6?w=400&h=400&fit=crop',
      tags: ['Classic', 'Low-maintenance', 'Clean'],
    },
    {
      name: 'Slicked Back',
      description: 'Sleek style with length slicked back. Elongates the face.',
      style: '2-3 inches on top, short faded sides, slicked back with product',
      difficulty: 'Moderate',
      maintenance: 'Trim every 3-4 weeks, daily styling needed',
      image: 'https://images.unsplash.com/photo-1493514789657-586cb221d7d7?w=400&h=400&fit=crop',
      tags: ['Elegant', 'Slicked', 'Formal'],
    },
    {
      name: 'High Fade Quiff',
      description: 'High fade with quiff style on top. Modern and distinctive.',
      style: 'High fade to skin, 3-4 inches textured top, side part',
      difficulty: 'Complex',
      maintenance: 'Trim every 3-4 weeks, product styling required',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop',
      tags: ['Modern', 'Distinctive', 'High-fashion'],
    },
  ],
  square: [
    {
      name: 'Buzz Cut',
      description: 'Ultra-short, minimal maintenance. Showcases strong features.',
      style: 'Uniform 1/4 inch to 1/2 inch all over',
      difficulty: 'Easy',
      maintenance: 'Trim every 2-3 weeks',
      image: 'https://images.unsplash.com/photo-1534126613408-c7ff92206b7f?w=400&h=400&fit=crop',
      tags: ['Minimal', 'Bold', 'Clean'],
    },
    {
      name: 'Long Taper Fade',
      description: 'Longer top with gradual taper. Adds softness to square jaws.',
      style: '3-4 inches on top, tapered fade on sides',
      difficulty: 'Moderate',
      maintenance: 'Trim every 4-5 weeks',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd77c59?w=400&h=400&fit=crop',
      tags: ['Soft', 'Tapered', 'Balanced'],
    },
    {
      name: 'Messy Quiff',
      description: 'Tousled, textured quiff. Relaxed yet stylish.',
      style: '3-4 inches messy top, low fade sides',
      difficulty: 'Moderate',
      maintenance: 'Trim every 4-5 weeks, light styling',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      tags: ['Relaxed', 'Textured', 'Casual'],
    },
  ],
  heart: [
    {
      name: 'Side Part Pomade',
      description: 'Sleek side part with volume on top. Softens forehead.',
      style: 'Side part, 2-3 inches on top, pomaded back',
      difficulty: 'Moderate',
      maintenance: 'Trim every 3-4 weeks, daily styling',
      image: 'https://images.unsplash.com/photo-1552058544-f6b08d1bdc25?w=400&h=400&fit=crop',
      tags: ['Classic', 'Elegant', 'Part'],
    },
    {
      name: 'Textured Fringe',
      description: 'Textured top with wispy fringe. Covers forehead beautifully.',
      style: 'Textured fringe covering forehead, tapered sides',
      difficulty: 'Moderate',
      maintenance: 'Trim every 4-5 weeks, light texturizing',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
      tags: ['Textured', 'Fringe', 'Modern'],
    },
    {
      name: 'Slicked Back Drop Fade',
      description: 'Voluminous slicked back top with drop fade. Statement style.',
      style: 'Drop fade on sides, 4-5 inches textured on top, slicked back',
      difficulty: 'Complex',
      maintenance: 'Trim every 3-4 weeks, product-heavy styling',
      image: 'https://images.unsplash.com/photo-1552886652-22e3fc3d58d1?w=400&h=400&fit=crop',
      tags: ['Statement', 'Voluminous', 'Slicked'],
    },
  ],
  oblong: [
    {
      name: 'Side Fade with Texture',
      description: 'Textured top with fade sides. Adds width to long faces.',
      style: 'Textured top 2-3 inches, fade to 1-2mm on sides',
      difficulty: 'Moderate',
      maintenance: 'Trim every 4 weeks, light styling',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      tags: ['Textured', 'Balanced', 'Modern'],
    },
    {
      name: 'Modern Quiff',
      description: 'Lifted quiff adds width perception. Sophisticated look.',
      style: 'Lifted quiff 3-4 inches, low fade sides',
      difficulty: 'Moderate',
      maintenance: 'Trim every 4 weeks, quiff product needed',
      image: 'https://images.unsplash.com/photo-1506755855726-117f66cf1e2d?w=400&h=400&fit=crop',
      tags: ['Lifted', 'Sophisticated', 'Quiff'],
    },
    {
      name: 'Faux Hawk',
      description: 'Central volume with tapered sides. Edgy and balanced.',
      style: 'Faux hawk shape 3-4 inches center, tapered sides',
      difficulty: 'Moderate',
      maintenance: 'Trim every 4 weeks, gel/pomade styling',
      image: 'https://images.unsplash.com/photo-1578090245379-d27f44a47da6?w=400&h=400&fit=crop',
      tags: ['Edgy', 'Central', 'Statement'],
    },
  ],
}

export function getHaircutsForFaceShape(faceShape: string): any[] {
  const shape = faceShape.toLowerCase()
  return haircutDatabase[shape] || haircutDatabase.oval
}
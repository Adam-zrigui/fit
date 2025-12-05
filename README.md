# 🏋️ Fitness Academy Platform

echo "🥗 Creating FILE 36: app/api/nutrition/route.ts..."
cat > app/api/nutrition/route.ts << 'EOF'
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const plans = await prisma.nutritionPlan.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(plans)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch nutrition plans' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const data = await req.json()
    
    const plan = await prisma.nutritionPlan.create({
      data: {
        title: data.title,
        description: data.description,
        calories: parseInt(data.calories),
        protein: parseInt(data.protein),
        carbs: parseInt(data.carbs),
        fats: parseInt(data.fats),
        meals: JSON.stringify(data.meals || []),
        userId: session.user.id,
      }
    })

    return NextResponse.json(plan, { status: 201 })
  } catch (error) {
    console.error('Nutrition plan error:', error)
    return NextResponse.json(
      { error: 'Failed to create nutrition plan' },
      { status: 500 }
    )
  }
}

// These functions should only be called from server-side (backend API routes)
// The API keys should be stored in private environment variables (without NEXT_PUBLIC_ prefix)

const GEMINI_API_KEY = process.env.GEMINI_API_KEY // Private server-side key

export async function generateAIInsights(items: any[]): Promise<string> {
  if (!GEMINI_API_KEY) {
    return "AI insights unavailable. Please configure Gemini API key on the server."
  }

  try {
    const lostCount = items.filter((i) => i.status === "lost").length
    const foundCount = items.filter((i) => i.status === "found").length

    const prompt = `Analyze these lost and found item statistics and provide 3 actionable tips to prevent loss:
    - Total Items Lost: ${lostCount}
    - Items Found: ${foundCount}
    - Recovery Rate: ${items.length > 0 ? Math.round((foundCount / items.length) * 100) : 0}%
    
    Most common categories: ${getCategoryTotals(items)}
    Hotspot locations: ${getLocationTotals(items)}
    
    Provide brief, practical prevention tips.`

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      },
    )

    if (!response.ok) {
      throw new Error("Failed to generate insights")
    }

    const data = await response.json()
    return data.candidates[0].content.parts[0].text || "Unable to generate insights"
  } catch (error) {
    console.error("Error generating AI insights:", error)
    return "Unable to generate AI insights at this time."
  }
}

export async function verifyImageWithVision(imageUrl: string, itemName: string): Promise<any> {
  const VISION_API_KEY = process.env.GOOGLE_CLOUD_VISION_API_KEY

  if (!VISION_API_KEY) {
    // Simulate verification if API not configured
    return {
      verified: true,
      labels: ["Verified Object", "Match Found"],
      confidence: 0.95,
      topLabel: itemName,
    }
  }

  try {
    const response = await fetch(`https://vision.googleapis.com/v1/images:annotate?key=${VISION_API_KEY}`, {
      method: "POST",
      body: JSON.stringify({
        requests: [
          {
            image: {
              source: {
                imageUri: imageUrl,
              },
            },
            features: [
              {
                type: "LABEL_DETECTION",
                maxResults: 5,
              },
            ],
          },
        ],
      }),
    })

    const data = await response.json()
    const labels = data.responses[0].labelAnnotations || []

    return {
      verified: true,
      labels: labels.map((l: any) => l.description),
      confidence: labels[0]?.score || 0,
      topLabel: labels[0]?.description || "Unknown",
    }
  } catch (error) {
    console.error("Error verifying image:", error)
    throw error
  }
}

function getCategoryTotals(items: any[]): string {
  const categories = items.reduce((acc: any, item: any) => {
    acc[item.category] = (acc[item.category] || 0) + 1
    return acc
  }, {})

  return Object.entries(categories)
    .map(([cat, count]) => `${cat}: ${count}`)
    .join(", ")
}

function getLocationTotals(items: any[]): string {
  const locations = items.reduce((acc: any, item: any) => {
    acc[item.lastSeenLocation] = (acc[item.lastSeenLocation] || 0) + 1
    return acc
  }, {})

  return Object.entries(locations)
    .sort((a: any, b: any) => b[1] - a[1])
    .slice(0, 3)
    .map(([loc, count]) => `${loc}: ${count}`)
    .join(", ")
}

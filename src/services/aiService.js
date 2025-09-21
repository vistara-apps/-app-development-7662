// Mock AI service - In production, this would integrate with OpenAI API
// Note: Real OpenAI integration requires API keys and backend implementation

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const generateOutline = async (topic) => {
  await delay(2000) // Simulate API call
  
  // Mock outline generation based on topic
  const outlines = {
    default: [
      {
        id: '1',
        title: 'Introduction',
        description: 'Hook, background information, and thesis statement',
        subpoints: [
          { id: '1a', text: 'Attention-grabbing opening' },
          { id: '1b', text: 'Context and background' },
          { id: '1c', text: 'Clear thesis statement' }
        ]
      },
      {
        id: '2',
        title: 'Main Argument 1',
        description: 'First supporting point with evidence',
        subpoints: [
          { id: '2a', text: 'Topic sentence' },
          { id: '2b', text: 'Supporting evidence' },
          { id: '2c', text: 'Analysis and explanation' }
        ]
      },
      {
        id: '3',
        title: 'Main Argument 2',
        description: 'Second supporting point with evidence',
        subpoints: [
          { id: '3a', text: 'Topic sentence' },
          { id: '3b', text: 'Supporting evidence' },
          { id: '3c', text: 'Analysis and explanation' }
        ]
      },
      {
        id: '4',
        title: 'Counterargument',
        description: 'Address opposing viewpoints and refute them',
        subpoints: [
          { id: '4a', text: 'Present counterargument' },
          { id: '4b', text: 'Acknowledge validity' },
          { id: '4c', text: 'Provide refutation' }
        ]
      },
      {
        id: '5',
        title: 'Conclusion',
        description: 'Summarize arguments and restate thesis',
        subpoints: [
          { id: '5a', text: 'Restate thesis' },
          { id: '5b', text: 'Summarize main points' },
          { id: '5c', text: 'Call to action or final thought' }
        ]
      }
    ]
  }
  
  return outlines.default
}

export const generateParagraph = async (sectionTitle, sectionDescription, essayTopic) => {
  await delay(1500) // Simulate API call
  
  // Mock paragraph generation
  const paragraphs = {
    'Introduction': `In today's rapidly evolving world, the topic of "${essayTopic}" has become increasingly significant and deserves careful examination. This issue affects millions of people worldwide and has far-reaching implications for our society. Understanding the complexities surrounding this matter is crucial for informed decision-making and meaningful progress. This essay will explore the various dimensions of ${essayTopic}, examining both its benefits and challenges, while arguing that a balanced approach is necessary to address the concerns and maximize the potential benefits for all stakeholders involved.`,
    
    'Main Argument 1': `The first major consideration regarding ${essayTopic} lies in its fundamental impact on society and individuals. Research has consistently shown that this issue influences multiple aspects of daily life, from economic opportunities to social relationships. For instance, recent studies indicate that when properly implemented, initiatives related to ${essayTopic} can lead to significant improvements in quality of life and community well-being. This evidence suggests that the benefits of addressing this topic thoughtfully far outweigh the potential drawbacks, making it a priority for both policymakers and citizens alike.`,
    
    'Main Argument 2': `Furthermore, the economic implications of ${essayTopic} cannot be overlooked in any comprehensive analysis. Data from various sources demonstrates that strategic investment in this area can yield substantial returns, both in terms of immediate benefits and long-term sustainability. Companies and organizations that have embraced innovative approaches to ${essayTopic} have often seen increased efficiency, reduced costs, and improved stakeholder satisfaction. These tangible outcomes provide compelling evidence that addressing this issue is not only morally imperative but also economically sound.`,
    
    'Counterargument': `Critics of aggressive action on ${essayTopic} often argue that the costs and potential disruptions outweigh the benefits, particularly in the short term. They contend that rapid changes could lead to unintended consequences and may disproportionately affect certain groups or communities. While these concerns are not without merit and deserve serious consideration, they should not prevent progress altogether. Instead, a thoughtful, gradual approach that incorporates feedback and adjustments can address many of these valid concerns while still moving forward with necessary improvements.`,
    
    'Conclusion': `In conclusion, the evidence overwhelmingly supports the importance of addressing ${essayTopic} through comprehensive and well-planned initiatives. While challenges and concerns exist, the potential benefits for individuals, communities, and society as a whole make this a worthy endeavor. Moving forward, it is essential that stakeholders work together to develop solutions that are both effective and equitable, ensuring that progress benefits everyone. The time for action is now, and with careful planning and commitment, we can create positive change that will have lasting impact for generations to come.`
  }
  
  return paragraphs[sectionTitle] || `This paragraph discusses ${sectionTitle} in the context of ${essayTopic}. ${sectionDescription} The content here would be generated based on the specific requirements and would provide detailed analysis, evidence, and reasoning to support the main arguments of the essay. This AI-generated content serves as a foundation that can be further refined and personalized to match the writer's voice and specific requirements.`
}

export const checkGrammar = async (text) => {
  await delay(1500) // Simulate API call
  
  // Mock grammar checking - return some example suggestions
  const mockSuggestions = [
    {
      id: '1',
      type: 'Grammar',
      severity: 'High',
      message: 'Subject-verb disagreement detected',
      original: 'The data shows',
      suggested: 'The data show',
      position: { start: 45, end: 60 }
    },
    {
      id: '2',
      type: 'Style',
      severity: 'Medium',
      message: 'Consider using active voice for stronger impact',
      original: 'The results were analyzed by researchers',
      suggested: 'Researchers analyzed the results',
      position: { start: 120, end: 155 }
    },
    {
      id: '3',
      type: 'Clarity',
      severity: 'Low',
      message: 'This sentence could be more concise',
      original: 'In spite of the fact that',
      suggested: 'Although',
      position: { start: 200, end: 225 }
    }
  ]
  
  // Randomly return some suggestions
  return Math.random() > 0.3 ? mockSuggestions.slice(0, Math.floor(Math.random() * 3) + 1) : []
}

export const checkPlagiarism = async (text) => {
  await delay(2000) // Simulate API call
  
  // Mock plagiarism checking
  const mockResults = {
    originalityScore: Math.floor(Math.random() * 30) + 70, // Random score between 70-100
    matches: Math.random() > 0.5 ? [
      {
        id: '1',
        similarity: Math.floor(Math.random() * 20) + 5,
        type: 'Internet Source',
        source: 'Wikipedia - Essay Writing',
        url: 'https://en.wikipedia.org/wiki/Essay',
        matchedText: 'An essay is a piece of writing that presents and supports a thesis or central argument.',
        recommendation: 'Consider paraphrasing this common definition or add proper citation.'
      },
      {
        id: '2',
        similarity: Math.floor(Math.random() * 15) + 3,
        type: 'Academic Paper',
        source: 'Journal of Academic Writing, 2022',
        url: 'https://example-journal.com/writing-principles',
        matchedText: 'Effective writing requires clear structure, logical flow, and compelling evidence.',
        recommendation: 'Add quotation marks and cite the original source.'
      }
    ] : []
  }
  
  return mockResults
}

// Real OpenAI integration would look like this:
/*
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const generateOutlineWithAI = async (topic) => {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert essay writing assistant. Generate a detailed outline for the given topic."
        },
        {
          role: "user",
          content: `Create a detailed essay outline for the topic: "${topic}". Include main sections, descriptions, and subpoints.`
        }
      ],
      temperature: 0.7,
    })
    
    // Parse the response and structure it appropriately
    return parseOutlineResponse(response.choices[0].message.content)
  } catch (error) {
    console.error('Error generating outline:', error)
    throw error
  }
}
*/
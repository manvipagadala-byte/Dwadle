const sampleEntries = [
  {
    date: new Date().toISOString(),
    topic: {
      title: 'Quorum Sensing',
      subtitle: 'How Bacteria Talk and Act Together',
      category: 'Biology',
      difficulty: 'intermediate',
      readingTime: 5,
      explanation: 'Quorum sensing is a biochemical communication system that bacteria use to coordinate collective behaviors based on population density.',
      whyItMatters: 'Disrupting bacterial communication offers a revolutionary approach to treating infectious diseases.',
      quote: 'In nature, nothing exists alone.',
      imageUrl: 'https://images.unsplash.com/photo-1461301214746-1e790926d323?w=800',
      wikipedia: {
        pageTitle: 'Quorum sensing',
        pageId: 161995,
        canonicalUrl: 'https://en.wikipedia.org/wiki/Quorum_sensing',
        summary: 'In biology, quorum sensing or quorum signaling (QS) is the process of cell-to-cell communication...',
        thumbnail: null,
        description: 'Biological ability to detect and respond to cell population density'
      }
    },
    creativeConnection: {
      concept: 'Social Media',
      category: 'Technology',
      userReflection: 'Just like bacteria coordinate through chemical signals, humans coordinate through digital signals.'
    },
    creationChallenge: {
      type: 'Design a System',
      description: 'Design a communication system inspired by bacterial quorum sensing.',
      userResponse: 'I would create a decentralized notification system that scales with user activity.'
    },
    reflection: 'I was amazed to learn that bacteria have such sophisticated communication systems. It completely changed my perspective on microbial life. The idea that single-celled organisms can coordinate collective behaviors is fascinating and has implications for how we think about intelligence and cooperation in nature.',
    mood: 'amazed',
    tags: ['biology', 'communication', 'microbiology', 'fascinating'],
    isFavorite: true,
    timeSpentLearning: 25
  },
  {
    date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    topic: {
      title: 'Mycorrhizal Networks',
      subtitle: 'The Underground Social Network of Trees',
      category: 'Biology',
      difficulty: 'intermediate',
      readingTime: 4,
      explanation: 'Mycorrhizal networks are underground fungal structures that connect individual plants and trees, allowing them to share vital resources.',
      whyItMatters: 'Understanding these fungal webs transforms our perception of nature from pure competition to complex cooperation.',
      quote: 'Trees are not solitary individuals; they are connected in a vast, vibrant underground network.',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Mycorrhizal_network.svg/1280px-Mycorrhizal_network.svg.png',
      wikipedia: {
        pageTitle: 'Mycorrhizal network',
        pageId: 38946634,
        canonicalUrl: 'https://en.wikipedia.org/wiki/Mycorrhizal_network',
        summary: 'A mycorrhizal network is an underground network found in forests and other plant communities...',
        thumbnail: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Mycorrhizal_network.svg/1280px-Mycorrhizal_network.svg.png',
        description: 'Underground fungal networks that connect individual plants together'
      }
    },
    creativeConnection: {
      concept: 'Internet',
      category: 'Technology',
      userReflection: 'The fungal network is essentially nature\'s version of the internet, with trees as servers and fungi as cables.'
    },
    creationChallenge: {
      type: 'Write a Poem',
      description: 'Write a poem about the hidden connections beneath our feet.',
      userResponse: 'Beneath the soil, a web unseen, Where fungal threads dance between, Connected roots in ancient pact, A network that will never be cracked.'
    },
    reflection: 'Learning about mycorrhizal networks made me see forests in a completely different way. I used to think of trees as competing for resources, but now I understand they cooperate through these incredible fungal networks. It\'s inspiring to think about how cooperation can be just as powerful as competition in nature.',
    mood: 'inspired',
    tags: ['biology', 'nature', 'cooperation', 'networks'],
    isFavorite: false,
    timeSpentLearning: 30
  },
  {
    date: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    topic: {
      title: 'Sonoluminescence',
      subtitle: 'Turning Sound into Light',
      category: 'Physics',
      difficulty: 'intermediate',
      readingTime: 3,
      explanation: 'Sonoluminescence occurs when high-frequency sound waves create microscopic gas bubbles that violently collapse and emit brief bursts of light.',
      whyItMatters: 'Understanding this phenomenon pushes the boundaries of fluid dynamics and thermodynamics.',
      quote: 'Where sound becomes light, nature demonstrates that even the simplest acoustic waves can concentrate extraordinary energy.',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Single_bubble_cropped.jpg',
      wikipedia: {
        pageTitle: 'Sonoluminescence',
        pageId: 42752,
        canonicalUrl: 'https://en.wikipedia.org/wiki/Sonoluminescence',
        summary: 'Sonoluminescence is luminescence induced by sound waves, such as in the emission of light from imploding bubbles...',
        thumbnail: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Single_bubble_cropped.jpg',
        description: 'Luminescence induced by sound waves'
      }
    },
    creativeConnection: {
      concept: 'Fireworks',
      category: 'Everyday Object',
      userReflection: 'Both sonoluminescence and fireworks involve creating light through energy concentration, but on vastly different scales.'
    },
    creationChallenge: {
      type: 'Design a Product',
      description: 'Design a medical device that uses sonoluminescence for targeted treatment.',
      userResponse: 'I would design a focused ultrasound device that creates micro-bubbles at specific tumor sites, using the extreme heat from collapse to destroy cancer cells while sparing healthy tissue.'
    },
    reflection: 'The concept of turning sound into light seems almost magical, but the physics behind it is fascinating. I\'m particularly intrigued by how collapsing bubbles can reach temperatures hotter than the sun\'s surface. This makes me think about how much energy is potentially available in simple acoustic phenomena that we usually take for granted.',
    mood: 'curious',
    tags: ['physics', 'sound', 'light', 'energy'],
    isFavorite: true,
    timeSpentLearning: 20
  }
];

(async () => {
  try {
    console.log('Creating 3 sample journal entries...\n');
    
    const createdEntries = [];
    for (const entry of sampleEntries) {
      const response = await fetch('http://localhost:3003/api/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      });
      
      const data = await response.json();
      if (data.success) {
        createdEntries.push(data.entry);
        console.log(`✓ Created entry: ${entry.topic.title} (ID: ${data.entry._id})`);
      } else {
        console.error(`✗ Failed to create entry: ${entry.topic.title}`, data.error);
      }
    }
    
    console.log(`\nSuccessfully created ${createdEntries.length} entries\n`);
    
    // Get final stats
    console.log('Final Statistics:');
    const statsResponse = await fetch('http://localhost:3003/api/journal/stats');
    const statsData = await statsResponse.json();
    console.log(JSON.stringify(statsData, null, 2));
    
    // Get all entries
    console.log('\nAll Entries:');
    const entriesResponse = await fetch('http://localhost:3003/api/journal');
    const entriesData = await entriesResponse.json();
    console.log(JSON.stringify(entriesData, null, 2));
    
  } catch (error) {
    console.error('Error:', error);
  }
})();

const aiTools = [
    {
        id: "video",
        title: "AI Video Tools",
        description: "Generate cinematic videos, reels, ads, and visual effects with industry-leading AI models.",
        icon: "video",
        tags: ["Kling", "Veo", "Runway"],
        color: "from-purple-500 to-indigo-500",
        size: "large"
    },
    {
        id: "image",
        title: "AI Image Tools",
        description: "Create stunning thumbnails, ads, social posts, and concept art in seconds.",
        icon: "image",
        tags: ["Midjourney", "DALL-E 3", "Stable Diffusion"],
        color: "from-blue-500 to-cyan-500",
        size: "medium"
    },
    {
        id: "audio",
        title: "AI Audio Tools",
        description: "Clone voices, generate music, and create professional voiceovers instantly.",
        icon: "mic",
        tags: ["ElevenLabs", "Suno", "Udio"],
        color: "from-emerald-500 to-teal-500",
        size: "medium"
    },
    {
        id: "editing",
        title: "AI Editing Plugins",
        description: "Access powerful AI features directly inside Premiere Pro and After Effects.",
        icon: "layers",
        tags: ["Premiere", "After Effects", "Final Cut"],
        color: "from-orange-500 to-rose-500",
        size: "small"
    }
];

const pricingPlans = [
    {
        id: "pay-as-you-go",
        name: "Pay As You Go",
        price: "Flexible",
        description: "No subscription required. Buy credits whenever you need them.",
        features: [
            "Full access to 100+ AI Tools",
            "No monthly commitment",
            "Credits never expire",
            "Standard generation speed",
            "Commercial usage license"
        ],
        cta: "Buy Credits",
        featured: false
    },
    {
        id: "creator",
        name: "Creator Plan",
        price: "$49",
        period: "/mo",
        description: "The ultimate package for professional content creators.",
        features: [
            "5,000 AI Credits included",
            "Unlimited Template Library",
            "Priority generation speed",
            "Multi-generation rendering",
            "Exclusive cinematic packs"
        ],
        cta: "Start Free Trial",
        featured: true
    },
    {
        id: "studio",
        name: "Studio Plan",
        price: "$149",
        period: "/mo",
        description: "Scalable AI power for agencies and production houses.",
        features: [
            "20,000 AI Credits included",
            "API Access for automation",
            "Dedicated account manager",
            "Custom AI model training",
            "Bulk rendering discounts"
        ],
        cta: "Contact Sales",
        featured: false
    }
];

const testimonials = [
    {
        name: "Alex Rivera",
        role: "Cinematic Filmmaker",
        content: "PromptEdit has completely changed my workflow. Accessing Kling and ElevenLabs in one place is a game-changer.",
        avatar: "https://i.pravatar.cc/150?u=alex"
    },
    {
        name: "Sarah Chen",
        role: "Creative Agency Director",
        content: "The templates alone are worth the price. We've cut our production time in half while improving quality.",
        avatar: "https://i.pravatar.cc/150?u=sarah"
    },
    {
        name: "Marcus Thorne",
        role: "YouTube Content Creator",
        content: "No more juggling 10 different subscriptions. I just pay for what I use and get the best results.",
        avatar: "https://i.pravatar.cc/150?u=marcus"
    }
];

const faqs = [
    {
        question: "What exactly is PromptEdit?",
        answer: "PromptEdit is a unified AI marketplace that allows you to access the world's most powerful AI models (Video, Audio, Image) from a single interface using a flexible credit system, eliminating the need for multiple monthly subscriptions."
    },
    {
        question: "How do AI credits work?",
        answer: "Credits are our platform's currency. Different tasks (like generating a 5-second video vs. a single image) cost different amounts of credits. You can buy them as needed or get a monthly allowance with a plan."
    },
    {
        question: "Can I use the generated content commercially?",
        answer: "Yes! All content generated through PromptEdit comes with a full commercial usage license, allowing you to use it for client work, ads, and monetized social media content."
    },
    {
        question: "Do the templates work in Premiere Pro?",
        answer: "Absolutely. Our templates are compatible with major editing software including Adobe Premiere Pro, After Effects, Final Cut Pro, and Davinci Resolve."
    }
];

const trustedPlatforms = [
    { name: "Kling", logo: "assets/icons/kling.svg" },
    { name: "Veo", logo: "assets/icons/veo.svg" },
    { name: "ElevenLabs", logo: "assets/icons/elevenlabs.svg" },
    { name: "Suno", logo: "assets/icons/suno.svg" },
    { name: "Ideogram", logo: "assets/icons/ideogram.svg" },
    { name: "HeyGen", logo: "assets/icons/heygen.svg" },
    { name: "Midjourney", logo: "assets/icons/midjourney.svg" },
    { name: "Runway", logo: "assets/icons/runway.svg" }
];

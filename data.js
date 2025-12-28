window.studyData = {
    user: {
        name: "Alex",
        level: "Intermediate",
        streak: 12,
        xp: 2450
    },
    tracks: [
        {
            id: "ai-foundations",
            title: "AI Foundations",
            description: "Master the mathematical and programming basics required for AI.",
            progress: 75,
            totalModules: 12,
            completedModules: 9,
            color: "var(--neon-blue)",
            modules: [
                { id: 1, title: "Linear Algebra", completed: true },
                { id: 2, title: "Calculus for ML", completed: true },
                { id: 3, title: "Python Data Structures", completed: true },
                { id: 4, title: "Probability & Statistics", completed: false }
            ]
        },
        {
            id: "machine-learning",
            title: "Machine Learning Ops",
            description: "End-to-end ML piplines, deployment, and monitoring.",
            progress: 30,
            totalModules: 10,
            completedModules: 3,
            color: "var(--neon-purple)",
            modules: [
                { id: 1, title: "Docker & Kubernetes", completed: true },
                { id: 2, title: "Model Serving", completed: true },
                { id: 3, title: "Feature Stores", completed: false }
            ]
        },
        {
            id: "nlp",
            title: "Natural Language Processing",
            description: "From RNNs to Transformers and LLMs.",
            progress: 0,
            totalModules: 15,
            completedModules: 0,
            color: "var(--neon-pink)",
            modules: [
                { id: 1, title: "Text Preprocessing", completed: false },
                { id: 2, title: "Word Embeddings", completed: false }
            ]
        }
    ],
    schedule: [
        { time: "09:00 AM", task: "Review Linear Algebra", type: "study" },
        { time: "11:00 AM", task: "Implement PyTorch Model", type: "code" },
        { time: "02:00 PM", task: "Read 'Attention is All You Need'", type: "read" }
    ]
};

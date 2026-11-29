/* =====================================
   AI COMPANION - JAVASCRIPT
===================================== */

// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // Select navigation elements
    const navItems = document.querySelectorAll(".nav-item");

    // Select AI Companion button
    const aiButton = document.getElementById("start-chat");


  // =====================================
// SIDEBAR NAVIGATION
// =====================================

function updateActiveNavigation() {
    const currentHash = window.location.hash || "#dashboard";

    navItems.forEach(item => {
        const target = item.getAttribute("href");

        item.classList.toggle("active", target === currentHash);
    });
}

navItems.forEach(item => {
    item.addEventListener("click", event => {
        const target = item.getAttribute("href");

        if (!target || !target.startsWith("#")) return;

        const destination = document.querySelector(target);

        if (!destination) {
            event.preventDefault();
            showNotification("This section is coming soon!");
            return;
        }

        updateActiveNavigation();
    });
});

// Update active item when hash changes
window.addEventListener("hashchange", updateActiveNavigation);

// Set the correct active item on page load
updateActiveNavigation();


    /* =====================================
       AI COMPANION BUTTON
    ===================================== */

    if (aiButton) {

        aiButton.addEventListener("click", () => {

            openAIWindow();

        });

    }


    /* =====================================
       NOTIFICATION SYSTEM
    ===================================== */

    function showNotification(message) {

        // Remove an existing notification
        const existing = document.querySelector(".notification");

        if (existing) {
            existing.remove();
        }

        // Create notification
        const notification = document.createElement("div");

        notification.className = "notification";

        notification.textContent = message;

        document.body.appendChild(notification);

        // Automatically remove notification
        setTimeout(() => {
            notification.remove();
        }, 3000);

    }


    /* =====================================
       AI COMPANION WINDOW
    ===================================== */

    function openAIWindow() {

        // Prevent duplicate windows
        if (document.querySelector(".ai-modal")) return;

        const modal = document.createElement("div");

        modal.className = "ai-modal";

        modal.innerHTML = `
            <div class="ai-modal-content">

                <div class="ai-modal-header">

                    <div class="ai-modal-brand">
                        <div class="brand-icon">
                            <i class="fa-solid fa-brain"></i>
                        </div>

                        <div>
                            <h3>AI Companion</h3>
                            <p>Your personal growth assistant</p>
                        </div>
                    </div>

                    <button class="close-ai" aria-label="Close">
                        <i class="fa-solid fa-xmark"></i>
                    </button>

                </div>

                <div class="ai-chat-area">

                    <div class="ai-welcome-message">
                        <div class="chat-icon">
                            <i class="fa-solid fa-wand-magic-sparkles"></i>
                        </div>

                        <h3>Hello, Explorer!</h3>

                        <p>
                            I'm your AI Companion. Soon, we'll work
                            together on your learning, productivity
                            and career goals.
                        </p>

                        <span>AI integration is coming soon.</span>
                    </div>

                </div>

                <div class="ai-input-area">

                    <input
                        type="text"
                        placeholder="AI chat will be available soon..."
                        disabled
                    >

                    <button disabled aria-label="Send message">
                        <i class="fa-solid fa-paper-plane"></i>
                    </button>

                </div>

            </div>
        `;

        document.body.appendChild(modal);

        // Close button
        const closeButton = modal.querySelector(".close-ai");

        closeButton.addEventListener("click", () => {
            modal.remove();
        });

        // Close when clicking outside
        modal.addEventListener("click", (event) => {

            if (event.target === modal) {
                modal.remove();
            }

        });

        // Close with Escape key
        function handleEscape(event) {

            if (event.key === "Escape") {
                modal.remove();

                document.removeEventListener(
                    "keydown",
                    handleEscape
                );
            }

        }

        document.addEventListener("keydown", handleEscape);

    }


    console.log("AI Companion initialized successfully!");

});

// EXPLORE SEARCH
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("explore-search");

    if (!searchInput) return;

    const cards = document.querySelectorAll(".explore-page article");

    const searchContainer = document.querySelector(".explore-search");

    const noResults = document.createElement("p");
    noResults.className = "no-search-results";
    noResults.textContent = "No results found. Try another keyword.";
    noResults.style.display = "none";

    // Place message AFTER the entire search bar
    searchContainer.insertAdjacentElement("afterend", noResults);

    searchInput.addEventListener("input", () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        let visibleCards = 0;

        cards.forEach(card => {
            const matches = card.textContent.toLowerCase().includes(searchTerm);

            card.style.display = matches ? "" : "none";

            if (matches) visibleCards++;
        });

        noResults.style.display =
            searchTerm !== "" && visibleCards === 0 ? "block" : "none";
    });
});

// CAREER PATH DETAILS
document.addEventListener("DOMContentLoaded", () => {
    const careerSection = document.querySelector("#career-discovery");

    if (!careerSection) return;

    const careerDetails = {
        "Full Stack Developer": {
            description: "Build complete web applications, working on both the frontend and backend.",
            skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL"],
            roadmap: [
                "Learn HTML and CSS",
                "Master JavaScript",
                "Learn React",
                "Explore Node.js and Express",
                "Learn databases and build full-stack projects"
            ],
            projects: ["Personal portfolio", "Task manager", "Student dashboard"]
        },

        "Cybersecurity Engineer": {
            description: "Learn how to protect computer systems, networks and applications.",
            skills: ["Networking", "Linux", "Python", "Operating Systems", "Security Fundamentals"],
            roadmap: [
                "Understand computer networks",
                "Learn Linux fundamentals",
                "Strengthen Python basics",
                "Study security concepts",
                "Practise in safe learning labs"
            ],
            projects: ["Password strength checker", "Log analyser", "Network monitoring dashboard"]
        },

        "AI / ML Engineer": {
            description: "Build intelligent systems that learn from data and help solve real-world problems.",
            skills: ["Python", "NumPy", "Pandas", "Statistics", "Machine Learning"],
            roadmap: [
                "Strengthen Python",
                "Learn NumPy and Pandas",
                "Study mathematics and statistics",
                "Understand machine learning",
                "Build beginner ML projects"
            ],
            projects: ["Study planner recommender", "Student performance predictor", "Simple image classifier"]
        },

        "Data Scientist": {
            description: "Use data analysis and statistical methods to discover patterns and support decisions.",
            skills: ["Python", "SQL", "Pandas", "Statistics", "Data Visualization"],
            roadmap: [
                "Learn Python fundamentals",
                "Study SQL",
                "Learn Pandas and NumPy",
                "Understand statistics",
                "Practise data analysis projects"
            ],
            projects: ["Student data analysis", "Movie trends dashboard", "Sales data visualizer"]
        }
    };

    careerSection.querySelectorAll(".discovery-card").forEach(card => {
        const title = card.querySelector("h3")?.textContent.trim();

        if (!careerDetails[title]) return;

        card.style.cursor = "pointer";

        card.addEventListener("click", () => {
            const details = careerDetails[title];

            const oldModal = document.querySelector(".career-modal");
            if (oldModal) oldModal.remove();

            const modal = document.createElement("div");
            modal.className = "career-modal";

            modal.innerHTML = `
                <div class="career-modal-content">
                    <button class="career-close" aria-label="Close">&times;</button>
                    <span class="career-label">CAREER EXPLORER</span>
                    <h2>${title}</h2>
                    <p>${details.description}</p>

                    <h3>Skills to develop</h3>
                    <div class="career-tags">
                        ${details.skills.map(skill => `<span>${skill}</span>`).join("")}
                    </div>

                    <h3>Learning roadmap</h3>
                    <ol>
                        ${details.roadmap.map(step => `<li>${step}</li>`).join("")}
                    </ol>

                    <h3>Project ideas</h3>
                    <ul>
                        ${details.projects.map(project => `<li>${project}</li>`).join("")}
                    </ul>
                </div>
            `;

            document.body.appendChild(modal);

            modal.querySelector(".career-close").addEventListener("click", () => {
                modal.remove();
            });

            modal.addEventListener("click", event => {
                if (event.target === modal) modal.remove();
            });

            const closeOnEscape = event => {
                if (event.key === "Escape") {
                    modal.remove();
                    document.removeEventListener("keydown", closeOnEscape);
                }
            };

            document.addEventListener("keydown", closeOnEscape);
        });
    });
});

/* SKILLS DISCOVERY FLOWCHART */

document.addEventListener("DOMContentLoaded", () => {

    const skillRoadmaps = {
        "python": {
            description: "Your programming foundation",
            steps: [
                ["01", "Python Basics", "Variables · Data types · Operators"],
                ["02", "Control Flow", "Conditions · Loops"],
                ["03", "Data Structures", "Lists · Tuples · Dictionaries · Sets"],
                ["04", "Functions & OOP", "Functions · Classes · Objects"],
                ["05", "Practical Python", "File handling · Modules · APIs"]
            ],
            branches: [
                ["Data Science", "NumPy · Pandas · Matplotlib"],
                ["Backend Development", "Flask · Django · APIs"]
            ]
        },

        "javascript": {
            description: "Your web development journey",
            steps: [
                ["01", "JavaScript Basics", "Variables · Data types · Operators"],
                ["02", "Core Concepts", "Functions · Arrays · Objects"],
                ["03", "DOM & Events", "HTML interaction · Event handling"],
                ["04", "Modern JavaScript", "ES6 · Promises · Async/Await"],
                ["05", "Frontend Development", "React · Components · State"]
            ],
            branches: [
                ["Frontend", "React · Next.js"],
                ["Backend", "Node.js · Express"]
            ]
        },

        "networking": {
            description: "Your computer networking journey",
            steps: [
                ["01", "Fundamentals", "Networks · LAN · WAN"],
                ["02", "Network Models", "OSI · TCP/IP"],
                ["03", "Addressing", "IP · Subnetting · DNS"],
                ["04", "Network Protocols", "HTTP · TCP · UDP"],
                ["05", "Network Security", "Firewalls · Monitoring"]
            ],
            branches: [
                ["Cybersecurity", "Network defence · Security analysis"],
                ["Networking", "Routing · Switching · Administration"]
            ]
        },

        "machine learning": {
            description: "Your artificial intelligence journey",
            steps: [
                ["01", "Programming Foundation", "Python · NumPy"],
                ["02", "Data Handling", "Pandas · Data cleaning"],
                ["03", "Mathematics", "Statistics · Linear algebra"],
                ["04", "Machine Learning", "Supervised · Unsupervised learning"],
                ["05", "Model Building", "Training · Testing · Evaluation"]
            ],
            branches: [
                ["Deep Learning", "Neural networks · Computer vision"],
                ["Applied AI", "Natural language processing · AI applications"]
            ]
        },

        "sql & databases": {
            description: "Your database learning journey",
            steps: [
                ["01", "Database Basics", "Tables · Rows · Columns"],
                ["02", "SQL Fundamentals", "SELECT · INSERT · UPDATE"],
                ["03", "Querying Data", "WHERE · GROUP BY · JOIN"],
                ["04", "Database Design", "Relationships · Normalization"],
                ["05", "Advanced SQL", "Subqueries · Indexes"]
            ],
            branches: [
                ["PostgreSQL", "Relational databases"],
                ["Data Analysis", "SQL · Reporting"]
            ]
        },

        "git & github": {
            description: "Your version control journey",
            steps: [
                ["01", "Git Basics", "Repositories · Commits"],
                ["02", "Core Commands", "Add · Commit · Push"],
                ["03", "Branching", "Branches · Merging"],
                ["04", "GitHub", "Remote repositories · Pull requests"],
                ["05", "Collaboration", "Team workflows · Code reviews"]
            ],
            branches: [
                ["Open Source", "Contributing to projects"],
                ["Team Development", "Collaborative workflows"]
            ]
        }
    };

    document.querySelectorAll(".skill-discovery-card").forEach(card => {

        const heading = card.querySelector("h3");
        if (!heading) return;

        const skillName = heading.textContent.trim().toLowerCase();
        const roadmap = skillRoadmaps[skillName];

        if (!roadmap) return;

        card.style.cursor = "pointer";

        card.addEventListener("click", () => {

            document.querySelector(".skill-roadmap-modal")?.remove();

            const modal = document.createElement("div");
            modal.className = "skill-roadmap-modal";

            modal.innerHTML = `
                <div class="skill-roadmap-content">

                    <button class="skill-roadmap-close">&times;</button>

                    <span class="skill-roadmap-label">SKILL LEARNING MAP</span>
                    <h2>${heading.textContent.trim()}</h2>
                    <p class="skill-roadmap-description">
                        ${roadmap.description}
                    </p>

                    <div class="roadmap-flow">

                        ${roadmap.steps.map((step, index) => `
                            <div class="roadmap-node"
                                data-stage="${step[1]}"
                                data-topics="${step[2]}"
                                role="button"
     tabindex="0">

    <span class="roadmap-number">${step[0]}</span>

    <div>
        <h3>${step[1]}</h3>
        <p>${step[2]}</p>
    </div>

    <span class="roadmap-expand">+</span>
</div>

                            ${index !== roadmap.steps.length - 1
                                ? '<div class="roadmap-arrow">↓</div>'
                                : ''}
                        `).join("")}

                        <div class="roadmap-arrow">↓</div>

                        <h3 class="roadmap-branch-heading">
                            Choose your direction
                        </h3>

                        <div class="roadmap-branches">
                            ${roadmap.branches.map(branch => `
                                <div class="roadmap-branch">
                                    <h3>${branch[0]}</h3>
                                    <p>${branch[1]}</p>
                                </div>
                            `).join("")}
                        </div>

                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            modal.querySelectorAll(".roadmap-node").forEach(node => {

    const openStage = () => {
        const existing = node.nextElementSibling;

        // Close an already-open stage
        if (existing?.classList.contains("roadmap-detail")) {
            existing.remove();
            node.querySelector(".roadmap-expand").textContent = "+";
            return;
        }

        // Close other open stages
        modal.querySelectorAll(".roadmap-detail").forEach(panel => panel.remove());
        modal.querySelectorAll(".roadmap-expand").forEach(icon => {
            icon.textContent = "+";
        });

        const title = node.dataset.stage;
        const topics = node.dataset.topics;

        const panel = document.createElement("div");
        panel.className = "roadmap-detail";

        const heading = document.createElement("h4");
        heading.textContent = "What you'll learn";

        const topicText = document.createElement("p");
        topicText.textContent = topics;

        const exercise = document.createElement("p");
        exercise.textContent =
            "Practice: Create a small example that demonstrates " + topics + ".";

        const label = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        label.append(checkbox, document.createTextNode(" Mark this stage complete"));

        checkbox.addEventListener("change", () => {
            node.classList.toggle("stage-completed", checkbox.checked);
        });

        panel.append(heading, topicText, exercise, label);
        node.after(panel);

        node.querySelector(".roadmap-expand").textContent = "−";
    };

    node.addEventListener("click", openStage);

    node.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openStage();
        }
    });
});

            modal.querySelector(".skill-roadmap-close")
                .addEventListener("click", () => modal.remove());

            modal.addEventListener("click", event => {
                if (event.target === modal) modal.remove();
            });

            const closeOnEscape = event => {
                if (event.key === "Escape") {
                    modal.remove();
                    document.removeEventListener("keydown", closeOnEscape);
                }
            };

            document.addEventListener("keydown", closeOnEscape);
        });
    });

});

/* PROJECT DISCOVERY BLUEPRINTS */

document.addEventListener("DOMContentLoaded", () => {

    const projectBlueprints = {
        "Personal Portfolio": {
            description: "Build your own professional online presence.",
            steps: [
                ["01", "Plan the Website", "Choose sections, content and layout"],
                ["02", "HTML Structure", "Create About, Skills and Projects sections"],
                ["03", "CSS Design", "Add styling, layouts and responsiveness"],
                ["04", "JavaScript", "Add interactions and animations"],
                ["05", "Deployment", "Publish your website online"]
            ],
            tools: ["VS Code", "HTML", "CSS", "JavaScript", "GitHub Pages"]
        },

        "AI Study Assistant": {
            description: "Create an intelligent assistant that supports student learning.",
            steps: [
                ["01", "Project Planning", "Identify student problems and features"],
                ["02", "Frontend", "Build dashboard and user interface"],
                ["03", "Backend", "Create APIs and application logic"],
                ["04", "AI Integration", "Connect an AI service"],
                ["05", "Database", "Store user and study information"],
                ["06", "Testing & Deployment", "Test and publish the application"]
            ],
            tools: ["HTML", "CSS", "JavaScript", "Python", "Database", "AI API"]
        },

        "Secure File Manager": {
            description: "Create an application for organized and secure file management.",
            steps: [
                ["01", "Requirements", "Identify file management features"],
                ["02", "Frontend", "Build file browsing interface"],
                ["03", "Authentication", "Create secure user login"],
                ["04", "File Management", "Implement upload and organization"],
                ["05", "Database", "Store file metadata"],
                ["06", "Security Testing", "Test access controls and protections"]
            ],
            tools: ["Python", "HTML", "CSS", "JavaScript", "Database"]
        }
    };

    document.querySelectorAll("#project-discovery .project-card")
        .forEach(card => {

            const heading = card.querySelector("h3");
            if (!heading) return;

            const title = heading.textContent.trim();
            const project = projectBlueprints[title];

            if (!project) return;

            card.style.cursor = "pointer";

            card.addEventListener("click", () => {

                document.querySelector(".project-blueprint-modal")?.remove();

                const modal = document.createElement("div");
                modal.className = "project-blueprint-modal";

                modal.innerHTML = `
                    <div class="project-blueprint-content">

                        <button class="project-blueprint-close">&times;</button>

                        <span class="project-blueprint-label">PROJECT BLUEPRINT</span>

                        <h2>${title}</h2>
                        <p class="project-description">${project.description}</p>

                        <h3>Development roadmap</h3>

                        <div class="project-flow">
                            ${project.steps.map((step, index) => `
                                <div class="project-stage">
                                    <span>${step[0]}</span>
                                    <div>
                                        <h4>${step[1]}</h4>
                                        <p>${step[2]}</p>
                                    </div>
                                </div>
                                ${index !== project.steps.length - 1
                                    ? '<div class="project-arrow">↓</div>'
                                    : ''}
                            `).join("")}
                        </div>

                        <h3>Technologies required</h3>

                        <div class="project-tools">
                            ${project.tools.map(tool => `<span>${tool}</span>`).join("")}
                        </div>

                    </div>
                `;

                document.body.appendChild(modal);

                modal.querySelector(".project-blueprint-close")
                    .addEventListener("click", () => modal.remove());

                modal.addEventListener("click", event => {
                    if (event.target === modal) modal.remove();
                });

                const closeOnEscape = event => {
                    if (event.key === "Escape") {
                        modal.remove();
                        document.removeEventListener("keydown", closeOnEscape);
                    }
                };

                document.addEventListener("keydown", closeOnEscape);
            });
        });
});

// OPPORTUNITIES DISCOVERY

document.addEventListener("DOMContentLoaded", () => {
    const opportunityDetails = {
        "Internships": {
            description: "Internships help you gain practical experience, understand how teams work, and apply what you learn in college.",
            prepare: [
                "Build a simple resume.",
                "Create a GitHub profile with a few projects.",
                "Practise programming and problem-solving basics.",
                "Prepare a short introduction about yourself."
            ],
            steps: [
                "Choose an area such as web development, cybersecurity or AI.",
                "Build or improve one relevant project.",
                "Search for suitable student internships.",
                "Check eligibility, dates and requirements.",
                "Apply with your resume and project links."
            ],
            places: [
                "Company career pages",
                "LinkedIn",
                "Internship portals",
                "College placement and training cell"
            ]
        },

        "Hackathons": {
            description: "Hackathons bring people together to create solutions to real-world problems within a limited time.",
            prepare: [
                "Learn the basics of one development area.",
                "Find teammates with complementary skills.",
                "Practise explaining an idea clearly.",
                "Explore simple projects you could build."
            ],
            steps: [
                "Find a hackathon that matches your interests.",
                "Read its problem statements and rules.",
                "Form a team and choose a manageable idea.",
                "Divide the work and build a prototype.",
                "Prepare a short demo and presentation."
            ],
            places: [
                "Devpost",
                "Unstop",
                "MLH (Major League Hacking)",
                "College technical clubs and communities"
            ]
        },

        "Student Programs": {
            description: "Student programs help learners develop technical skills, connect with communities and explore learning opportunities.",
            prepare: [
                "Create a clear student profile.",
                "Keep your resume and GitHub profile updated.",
                "Identify the topics you want to learn.",
                "Check the eligibility requirements of each program."
            ],
            steps: [
                "Explore programs offered by companies and communities.",
                "Compare their learning goals and requirements.",
                "Prepare any requested application materials.",
                "Apply before the deadline.",
                "Participate actively if selected."
            ],
            places: [
                "Microsoft Learn",
                "Google Developer Groups",
                "GitHub Education",
                "Official company and community websites"
            ]
        }
    };

    const opportunityCards = document.querySelectorAll(
        "#opportunity-discovery .opportunity-card"
    );

    opportunityCards.forEach(card => {
        card.addEventListener("click", () => {
            const title = card.querySelector("h3").textContent.trim();
            const details = opportunityDetails[title];

            if (!details) return;

            const oldModal = document.querySelector(".opportunity-modal");
            if (oldModal) oldModal.remove();

            const modal = document.createElement("div");
            modal.className = "opportunity-modal";

            modal.innerHTML = `
                <div class="opportunity-modal-content">
                    <button class="opportunity-close" aria-label="Close">&times;</button>

                    <span class="opportunity-label">OPPORTUNITY GUIDE</span>
                    <h2>${title}</h2>
                    <p class="opportunity-description">${details.description}</p>

                    <div class="opportunity-detail-section">
                        <h3><i class="fa-solid fa-list-check"></i> What to prepare</h3>
                        <ul>
                            ${details.prepare.map(item => `<li>${item}</li>`).join("")}
                        </ul>
                    </div>

                    <div class="opportunity-detail-section">
                        <h3><i class="fa-solid fa-route"></i> Your action plan</h3>
                        <div class="opportunity-steps">
                            ${details.steps.map((step, index) => `
                                <div class="opportunity-step">
                                    <span>${index + 1}</span>
                                    <p>${step}</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>

                    <div class="opportunity-detail-section">
                        <h3><i class="fa-solid fa-compass"></i> Where to explore</h3>
                        <ul>
                            ${details.places.map(place => `<li>${place}</li>`).join("")}
                        </ul>
                    </div>

                    <p class="opportunity-note">
                        Always check the official website for current eligibility,
                        application dates and program details.
                    </p>
                </div>
            `;

            document.body.appendChild(modal);
            document.body.style.overflow = "hidden";

            const closeModal = () => {
                modal.remove();
                document.body.style.overflow = "";
            };

            modal.querySelector(".opportunity-close")
                .addEventListener("click", closeModal);

            modal.addEventListener("click", event => {
                if (event.target === modal) closeModal();
            });

            document.addEventListener("keydown", function handleEscape(event) {
                if (event.key === "Escape") {
                    closeModal();
                    document.removeEventListener("keydown", handleEscape);
                }
            });
        });
    });
});

// =====================================
// LEARNING HUB - EXPLORE RESOURCES
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const resourceButton = document.getElementById("explore-resources-btn");

    if (!resourceButton) return;

    const resources = [
        {
            title: "Web Development",
            icon: "fa-code",
            links: [
                ["MDN Web Docs", "https://developer.mozilla.org/"],
                ["freeCodeCamp", "https://www.freecodecamp.org/"],
                ["The Odin Project", "https://www.theodinproject.com/"]
            ]
        },
        {
            title: "Python Programming",
            icon: "fa-python",
            links: [
                ["Python Official Tutorial", "https://docs.python.org/3/tutorial/"],
                ["W3Schools Python", "https://www.w3schools.com/python/"],
                ["Programiz Python", "https://www.programiz.com/python-programming"]
            ]
        },
        {
            title: "Cybersecurity",
            icon: "fa-shield-halved",
            links: [
                ["Cisco Skills for All", "https://skillsforall.com/"],
                ["TryHackMe", "https://tryhackme.com/"],
                ["OWASP", "https://owasp.org/"]
            ]
        },
        {
            title: "DSA & Problem Solving",
            icon: "fa-brain",
            links: [
                ["GeeksforGeeks", "https://www.geeksforgeeks.org/"],
                ["LeetCode", "https://leetcode.com/"],
                ["HackerRank", "https://www.hackerrank.com/"]
            ]
        },
        {
            title: "AI & Machine Learning",
            icon: "fa-robot",
            links: [
                ["Google Machine Learning", "https://developers.google.com/machine-learning"],
                ["Kaggle Learn", "https://www.kaggle.com/learn"],
                ["Microsoft Learn AI", "https://learn.microsoft.com/en-us/training/ai/"]
            ]
        }
    ];

    resourceButton.addEventListener("click", () => {

        const oldModal = document.querySelector(".learning-resource-modal");
        if (oldModal) oldModal.remove();

        const modal = document.createElement("div");
        modal.className = "learning-resource-modal";

        modal.innerHTML = `
            <div class="learning-resource-content">

                <button class="resource-close" aria-label="Close">
                    &times;
                </button>

                <span class="resource-label">LEARNING HUB</span>

                <h2>Explore Learning Resources</h2>

                <p class="resource-intro">
                    Choose a subject and discover resources to build your skills.
                </p>

                <div class="resource-list">

                    ${resources.map(resource => `
                        <div class="resource-category">

                            <h3>
                                <i class="fa-solid ${resource.icon}"></i>
                                ${resource.title}
                            </h3>

                            <div class="resource-links">
                                ${resource.links.map(link => `
                                    <a href="${link[1]}"
                                       target="_blank"
                                       rel="noopener noreferrer">
                                        ${link[0]}
                                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                                    </a>
                                `).join("")}
                            </div>

                        </div>
                    `).join("")}

                </div>

            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = "hidden";

        const closeModal = () => {
            modal.remove();
            document.body.style.overflow = "";
        };

        modal.querySelector(".resource-close")
            .addEventListener("click", closeModal);

        modal.addEventListener("click", event => {
            if (event.target === modal) closeModal();
        });

        document.addEventListener("keydown", function handleEscape(event) {
            if (event.key === "Escape") {
                closeModal();
                document.removeEventListener("keydown", handleEscape);
            }
        });

    });

});


// =====================================
// LEARNING HUB - MY LEARNING GOALS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const goalsButton = document.getElementById("learning-goals-btn");

    if (!goalsButton) return;

    let learningGoals = JSON.parse(
        localStorage.getItem("learningGoals") || "[]"
    );

    goalsButton.addEventListener("click", () => {

        const oldModal = document.querySelector(".learning-goals-modal");
        if (oldModal) oldModal.remove();

        const modal = document.createElement("div");
        modal.className = "learning-goals-modal";

        modal.innerHTML = `
            <div class="learning-goals-content">

                <button class="goals-close" aria-label="Close">&times;</button>

                <span class="goals-label">YOUR LEARNING JOURNEY</span>
                <h2>My Learning Goals</h2>

                <p class="goals-intro">
                    Set small goals, track your progress and celebrate your growth.
                </p>

                <form class="goals-form">
                    <input
                        type="text"
                        class="goal-input"
                        placeholder="Example: Complete JavaScript basics"
                        maxlength="100"
                        required
                    >
                    <button type="submit">Add Goal</button>
                </form>

                <div class="goals-summary">
                    <span>Total: <strong class="total-goals">0</strong></span>
                    <span>Completed: <strong class="completed-goals">0</strong></span>
                </div>

                <div class="goals-list"></div>

            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = "hidden";

        const closeModal = () => {
            modal.remove();
            document.body.style.overflow = "";
        };

        modal.querySelector(".goals-close")
            .addEventListener("click", closeModal);

        modal.addEventListener("click", event => {
            if (event.target === modal) closeModal();
        });

        document.addEventListener("keydown", function handleEscape(event) {
            if (event.key === "Escape" && document.body.contains(modal)) {
                closeModal();
                document.removeEventListener("keydown", handleEscape);
            }
        });

        const form = modal.querySelector(".goals-form");
        const input = modal.querySelector(".goal-input");
        const list = modal.querySelector(".goals-list");

        function saveGoals() {
            localStorage.setItem("learningGoals", JSON.stringify(learningGoals));
        }

        function renderGoals() {

            list.innerHTML = "";

            const total = learningGoals.length;
            const completed = learningGoals.filter(goal => goal.completed).length;

            modal.querySelector(".total-goals").textContent = total;
            modal.querySelector(".completed-goals").textContent = completed;

            if (total === 0) {
                list.innerHTML = `
                    <div class="empty-goals">
                        <i class="fa-solid fa-bullseye"></i>
                        <p>No goals yet. Add your first learning goal!</p>
                    </div>
                `;
                return;
            }

            learningGoals.forEach(goal => {

                const goalItem = document.createElement("div");
                goalItem.className = "goal-item";

                const goalText = document.createElement("span");
                goalText.className = "goal-text";
                goalText.textContent = goal.text;

                if (goal.completed) {
                    goalText.classList.add("completed");
                }

                const actions = document.createElement("div");
                actions.className = "goal-actions";

                const completeButton = document.createElement("button");
                completeButton.className = "goal-complete";
                completeButton.textContent = goal.completed ? "Undo" : "Complete";

                completeButton.addEventListener("click", () => {
                    goal.completed = !goal.completed;
                    saveGoals();
                    renderGoals();
                });

                const deleteButton = document.createElement("button");
                deleteButton.className = "goal-delete";
                deleteButton.textContent = "Delete";

                deleteButton.addEventListener("click", () => {
                    learningGoals = learningGoals.filter(item => item.id !== goal.id);
                    saveGoals();
                    renderGoals();
                });

                actions.append(completeButton, deleteButton);
                goalItem.append(goalText, actions);
                list.appendChild(goalItem);

            });
        }

        form.addEventListener("submit", event => {
            event.preventDefault();

            const text = input.value.trim();

            if (!text) return;

            learningGoals.push({
                id: Date.now(),
                text: text,
                completed: false
            });

            saveGoals();
            renderGoals();

            input.value = "";
            input.focus();
        });

        renderGoals();

    });

});

// =====================================
// LEARNING HUB - PRACTICE PROJECTS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const projectsButton = document.getElementById("practice-projects-btn");

    if (!projectsButton) return;

    const projects = [
        // BEGINNER
        {
            title: "Personal Portfolio Website",
            level: "Beginner",
            description: "Build a personal website to showcase your skills, projects and achievements.",
            technologies: "HTML, CSS, JavaScript",
            skills: "Web design, responsive layouts, DOM basics"
        },
        {
            title: "Smart Calculator",
            level: "Beginner",
            description: "Create a calculator that performs basic mathematical operations.",
            technologies: "HTML, CSS, JavaScript",
            skills: "Functions, event handling, JavaScript logic"
        },
        {
            title: "To-Do List App",
            level: "Beginner",
            description: "Build an application to add, complete and manage daily tasks.",
            technologies: "HTML, CSS, JavaScript, LocalStorage",
            skills: "DOM manipulation, arrays, browser storage"
        },

        // INTERMEDIATE
        {
            title: "Weather Dashboard",
            level: "Intermediate",
            description: "Create a dashboard that displays weather information using a weather API.",
            technologies: "HTML, CSS, JavaScript, REST API",
            skills: "API integration, asynchronous JavaScript, JSON"
        },
        {
            title: "Expense Tracker",
            level: "Intermediate",
            description: "Build an application to record expenses and organize spending categories.",
            technologies: "JavaScript, CSS, LocalStorage",
            skills: "Data handling, calculations, charts"
        },
        {
            title: "Interactive Quiz Application",
            level: "Intermediate",
            description: "Create a quiz platform with questions, scoring and progress tracking.",
            technologies: "HTML, CSS, JavaScript",
            skills: "Arrays, objects, application logic"
        },

        // ADVANCED
        {
            title: "AI Student Companion",
            level: "Advanced",
            description: "Build a student platform with learning goals, productivity tools and AI-powered guidance.",
            technologies: "HTML, CSS, JavaScript, Node.js, Database, AI API",
            skills: "Full-stack development, API integration, AI integration"
        },
        {
            title: "Cybersecurity Learning Dashboard",
            level: "Advanced",
            description: "Create a defensive cybersecurity learning platform with topic guides, quizzes and progress tracking.",
            technologies: "JavaScript, Node.js, Database",
            skills: "Secure development, authentication concepts, database management"
        },
        {
            title: "Full-Stack Task Manager",
            level: "Advanced",
            description: "Build a task management platform with user accounts, saved tasks and progress statistics.",
            technologies: "HTML, CSS, JavaScript, Node.js, Express, PostgreSQL",
            skills: "Backend development, CRUD operations, database design"
        }
    ];

    projectsButton.addEventListener("click", () => {

        const oldModal = document.querySelector(".practice-projects-modal");
        if (oldModal) oldModal.remove();

        const modal = document.createElement("div");
        modal.className = "practice-projects-modal";

        modal.innerHTML = `
            <div class="practice-projects-content">

                <button class="projects-close" aria-label="Close">&times;</button>

                <span class="projects-label">BUILD YOUR SKILLS</span>
                <h2>Explore Practice Projects</h2>

                <p class="projects-intro">
                    Learn by building. Choose a project that matches your current level.
                </p>

                <div class="project-filters">
                    <button class="project-filter active" data-level="All">All</button>
                    <button class="project-filter" data-level="Beginner">Beginner</button>
                    <button class="project-filter" data-level="Intermediate">Intermediate</button>
                    <button class="project-filter" data-level="Advanced">Advanced</button>
                </div>

                <div class="project-list"></div>

            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = "hidden";

        const closeModal = () => {
            modal.remove();
            document.body.style.overflow = "";
            document.removeEventListener("keydown", handleEscape);
        };

        const closeButton = modal.querySelector(".projects-close");

        closeButton.addEventListener("click", closeModal);

        modal.addEventListener("click", event => {
            if (event.target === modal) closeModal();
        });

        function handleEscape(event) {
            if (event.key === "Escape") closeModal();
        }

        document.addEventListener("keydown", handleEscape);

        const projectList = modal.querySelector(".project-list");
        const filterButtons = modal.querySelectorAll(".project-filter");

        function renderProjects(level = "All") {

            projectList.innerHTML = "";

            const filteredProjects = level === "All"
                ? projects
                : projects.filter(project => project.level === level);

            filteredProjects.forEach(project => {

                const card = document.createElement("div");
                card.className = "practice-project-card";

                const title = document.createElement("h3");
                title.textContent = project.title;

                const badge = document.createElement("span");
                badge.className = "project-level " + project.level.toLowerCase();
                badge.textContent = project.level;

                const description = document.createElement("p");
                description.textContent = project.description;

                const technologies = document.createElement("p");
                technologies.className = "project-info";
                technologies.textContent = "Technologies: " + project.technologies;

                const skills = document.createElement("p");
                skills.className = "project-info";
                skills.textContent = "Skills: " + project.skills;

                card.append(title, badge, description, technologies, skills);
                projectList.appendChild(card);

            });
        }

        filterButtons.forEach(button => {
            button.addEventListener("click", () => {

                filterButtons.forEach(item => item.classList.remove("active"));

                button.classList.add("active");

                renderProjects(button.dataset.level);
            });
        });

        renderProjects();

    });

});

// =====================================
// LEARNING HUB - LEARNING PROGRESS
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const progressButton = document.getElementById("learning-progress-btn");

    if (!progressButton) return;

    progressButton.addEventListener("click", () => {

        const oldModal = document.querySelector(".learning-progress-modal");
        if (oldModal) oldModal.remove();

        const modal = document.createElement("div");
        modal.className = "learning-progress-modal";

        modal.innerHTML = `
            <div class="learning-progress-content">

                <button class="progress-close" aria-label="Close">&times;</button>

                <span class="progress-label">YOUR GROWTH JOURNEY</span>

                <h2>Learning Progress</h2>

                <p class="progress-intro">
                    Every completed goal is another step forward.
                </p>

                <div class="progress-stats">

                    <div class="progress-stat-card">
                        <i class="fa-solid fa-bullseye"></i>
                        <h3 class="progress-total">0</h3>
                        <p>Total Goals</p>
                    </div>

                    <div class="progress-stat-card">
                        <i class="fa-solid fa-circle-check"></i>
                        <h3 class="progress-completed">0</h3>
                        <p>Completed</p>
                    </div>

                    <div class="progress-stat-card">
                        <i class="fa-solid fa-clock"></i>
                        <h3 class="progress-pending">0</h3>
                        <p>Pending</p>
                    </div>

                </div>

                <div class="progress-overview">

                    <div class="progress-heading">
                        <h3>Overall Completion</h3>
                        <strong class="progress-percentage">0%</strong>
                    </div>

                    <div class="progress-track">
                        <div class="progress-fill"></div>
                    </div>

                    <p class="progress-message">
                        Start adding goals to track your learning journey.
                    </p>

                </div>

                <div class="progress-goals-section">
                    <h3>Your Goals Overview</h3>
                    <div class="progress-goals-list"></div>
                </div>

            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = "hidden";

        const closeModal = () => {
            modal.remove();
            document.body.style.overflow = "";
            document.removeEventListener("keydown", handleEscape);
        };

        modal.querySelector(".progress-close")
            .addEventListener("click", closeModal);

        modal.addEventListener("click", event => {
            if (event.target === modal) closeModal();
        });

        function handleEscape(event) {
            if (event.key === "Escape") closeModal();
        }

        document.addEventListener("keydown", handleEscape);

        // Read saved learning goals
        const goals = JSON.parse(
            localStorage.getItem("learningGoals") || "[]"
        );

        const total = goals.length;
        const completed = goals.filter(goal => goal.completed).length;
        const pending = total - completed;

        const percentage = total === 0
            ? 0
            : Math.round((completed / total) * 100);

        // Update statistics
        modal.querySelector(".progress-total").textContent = total;
        modal.querySelector(".progress-completed").textContent = completed;
        modal.querySelector(".progress-pending").textContent = pending;

        modal.querySelector(".progress-percentage").textContent =
            percentage + "%";

        modal.querySelector(".progress-fill").style.width =
            percentage + "%";

        // Progress message
        const message = modal.querySelector(".progress-message");

        if (total === 0) {
            message.textContent = "Start by creating your first learning goal!";
        } else if (percentage === 100) {
            message.textContent = "Amazing! You completed all your learning goals!";
        } else if (percentage >= 50) {
            message.textContent = "Great progress! Keep moving forward.";
        } else {
            message.textContent = "Every small step counts. Keep learning!";
        }

        // Display individual goals
        const goalsList = modal.querySelector(".progress-goals-list");

        if (total === 0) {

            goalsList.innerHTML = `
                <div class="progress-empty">
                    <i class="fa-solid fa-book-open"></i>
                    <p>No learning goals found yet.</p>
                </div>
            `;

        } else {

            goals.forEach(goal => {

                const item = document.createElement("div");
                item.className = "progress-goal-item";

                const name = document.createElement("span");
                name.textContent = goal.text;

                const status = document.createElement("span");
                status.className = goal.completed
                    ? "progress-status completed"
                    : "progress-status pending";

                status.textContent = goal.completed
                    ? "Completed"
                    : "In Progress";

                item.append(name, status);
                goalsList.appendChild(item);

            });

        }

    });

});

document.addEventListener("DOMContentLoaded", () => {

    const plannerForm = document.getElementById("planner-form");
    const taskTitle = document.getElementById("planner-task-title");
    const taskDescription = document.getElementById("planner-task-description");
    const taskDate = document.getElementById("planner-task-date");
    const taskPriority = document.getElementById("planner-task-priority");
    const taskList = document.getElementById("planner-task-list");
    const taskFilter = document.getElementById("planner-filter");

    const totalCount = document.getElementById("planner-total");
    const completedCount = document.getElementById("planner-completed");
    const pendingCount = document.getElementById("planner-pending");

    if (!plannerForm) return;

    let plannerTasks = [];

    try {
        plannerTasks = JSON.parse(localStorage.getItem("plannerTasks")) || [];
    } catch (error) {
        plannerTasks = [];
    }

    function saveTasks() {
        localStorage.setItem("plannerTasks", JSON.stringify(plannerTasks));
    }

    function updateStats() {
        const completed = plannerTasks.filter(task => task.completed).length;
        const pending = plannerTasks.length - completed;

        totalCount.textContent = plannerTasks.length;
        completedCount.textContent = completed;
        pendingCount.textContent = pending;
    }

    function renderTasks() {

        taskList.replaceChildren();

        const filter = taskFilter.value;

        const filteredTasks = plannerTasks.filter(task => {
            if (filter === "Pending") return !task.completed;
            if (filter === "Completed") return task.completed;
            return true;
        });

        if (filteredTasks.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "No tasks found. Add a task to get started!";
            taskList.appendChild(emptyMessage);
        }

        filteredTasks.forEach(task => {

            const card = document.createElement("div");
            card.className = "planner-task-card";

            if (task.completed) {
                card.classList.add("completed");
            }

            const details = document.createElement("div");
            details.className = "planner-task-details";

            const title = document.createElement("h4");
            title.textContent = task.title;

            const description = document.createElement("p");
            description.textContent = task.description || "No description added.";

            const date = document.createElement("p");
            date.textContent = "Due: " + task.date;

            const priority = document.createElement("span");
            priority.className = "planner-priority " + task.priority.toLowerCase();
            priority.textContent = task.priority + " Priority";

            details.append(title, description, date, priority);

            const actions = document.createElement("div");
            actions.className = "planner-task-actions";

            const completeButton = document.createElement("button");
            completeButton.type = "button";
            completeButton.textContent = task.completed ? "Undo" : "Complete";

            completeButton.addEventListener("click", () => {
                task.completed = !task.completed;
                saveTasks();
                renderTasks();
            });

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "Edit";

            editButton.addEventListener("click", () => {

                const newTitle = prompt("Edit task title:", task.title);

                if (newTitle === null || newTitle.trim() === "") return;

                const newDescription = prompt(
                    "Edit task description:",
                    task.description
                );

                if (newDescription === null) return;

                task.title = newTitle.trim();
                task.description = newDescription.trim();

                saveTasks();
                renderTasks();
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {

                const confirmed = confirm("Delete this task?");

                if (!confirmed) return;

                plannerTasks = plannerTasks.filter(item => item.id !== task.id);

                saveTasks();
                renderTasks();
            });

            actions.append(completeButton, editButton, deleteButton);

            card.append(details, actions);
            taskList.appendChild(card);
        });

        updateStats();
    }

    plannerForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const newTask = {
            id: Date.now(),
            title: taskTitle.value.trim(),
            description: taskDescription.value.trim(),
            date: taskDate.value,
            priority: taskPriority.value,
            completed: false
        };

        if (!newTask.title || !newTask.date) return;

        plannerTasks.push(newTask);

        saveTasks();
        plannerForm.reset();

        taskPriority.value = "Medium";

        renderTasks();
    });

    taskFilter.addEventListener("change", renderTasks);

    renderTasks();

});

document.addEventListener("DOMContentLoaded", () => {

    const timerDisplay = document.getElementById("focus-timer");
    if (!timerDisplay) return;

    const focusModeBtn = document.getElementById("focus-mode-btn");
    const breakModeBtn = document.getElementById("break-mode-btn");
    const startBtn = document.getElementById("focus-start-btn");
    const pauseBtn = document.getElementById("focus-pause-btn");
    const resetBtn = document.getElementById("focus-reset-btn");
    const statusText = document.getElementById("focus-status");

    const totalTimeDisplay = document.getElementById("total-focus-time");
    const sessionsDisplay = document.getElementById("focus-sessions");
    const dailyDisplay = document.getElementById("focus-daily-progress");

    const DAILY_GOAL = 2;

    let mode = "focus";
    let duration = 25 * 60;
    let remaining = duration;
    let interval = null;
    let running = false;

    let focusData = {
        totalSeconds: 0,
        sessions: 0,
        focusDays: [],
        dailySessions: {}
    };

    try {
        const saved = JSON.parse(localStorage.getItem("focusData"));

        if (saved && typeof saved === "object") {
            focusData = {
                ...focusData,
                ...saved,
                focusDays: Array.isArray(saved.focusDays) ? saved.focusDays : [],
                dailySessions: saved.dailySessions && typeof saved.dailySessions === "object"
                    ? saved.dailySessions
                    : {}
            };
        }
    } catch (error) {
        console.warn("Could not load focus data.");
    }

    function saveFocusData() {
        localStorage.setItem("focusData", JSON.stringify(focusData));
    }

    function getToday() {
        const now = new Date();

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(remaining / 60);
        const seconds = remaining % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");
    }

    function updateStats() {
        const totalMinutes = Math.floor(focusData.totalSeconds / 60);
        const today = getToday();
        const todaySessions = focusData.dailySessions[today] || 0;

        totalTimeDisplay.textContent = totalMinutes + " min";
        sessionsDisplay.textContent = focusData.sessions;
        dailyDisplay.textContent = todaySessions + " / " + DAILY_GOAL;

        updateAchievements();
    }

    function updateAchievements() {

        const badges = [
            {
                id: "badge-first-session",
                unlocked: focusData.sessions >= 1
            },
            {
                id: "badge-one-hour",
                unlocked: focusData.totalSeconds >= 3600
            },
            {
                id: "badge-five-hours",
                unlocked: focusData.totalSeconds >= 18000
            },
            {
                id: "badge-seven-days",
                unlocked: focusData.focusDays.length >= 7
            }
        ];

        badges.forEach(badge => {
            const element = document.getElementById(badge.id);

            if (!element) return;

            element.classList.toggle("unlocked", badge.unlocked);

            const status = element.querySelector("span");

            if (status) {
                status.textContent = badge.unlocked ? "Unlocked" : "Locked";
            }
        });
    }

    function stopTimer() {
        clearInterval(interval);
        interval = null;
        running = false;
    }

    function setMode(newMode) {
        stopTimer();

        mode = newMode;
        duration = mode === "focus" ? 25 * 60 : 5 * 60;
        remaining = duration;

        focusModeBtn.classList.toggle("active", mode === "focus");
        breakModeBtn.classList.toggle("active", mode === "break");

        statusText.textContent =
            mode === "focus" ? "Ready to focus?" : "Time for a short break.";

        updateTimerDisplay();
    }

    function completeFocusSession() {

        const today = getToday();

        focusData.totalSeconds += duration;
        focusData.sessions += 1;

        if (!focusData.focusDays.includes(today)) {
            focusData.focusDays.push(today);
        }

        focusData.dailySessions[today] =
            (focusData.dailySessions[today] || 0) + 1;

        saveFocusData();
        updateStats();

        statusText.textContent = "Focus session completed! Take a break.";
    }

    function startTimer() {
        if (running) return;

        if (remaining <= 0) {
            remaining = duration;
            updateTimerDisplay();
        }

        running = true;

        statusText.textContent =
            mode === "focus" ? "Stay focused..." : "Enjoy your break.";

        interval = setInterval(() => {

            remaining--;
            updateTimerDisplay();

            if (remaining <= 0) {

                stopTimer();

                if (mode === "focus") {
                    completeFocusSession();
                } else {
                    statusText.textContent = "Break completed. Ready when you are!";
                }
            }

        }, 1000);
    }

    startBtn.addEventListener("click", startTimer);

    pauseBtn.addEventListener("click", () => {
        if (!running) return;

        stopTimer();
        statusText.textContent = "Timer paused.";
    });

    resetBtn.addEventListener("click", () => {
        stopTimer();
        remaining = duration;

        statusText.textContent =
            mode === "focus" ? "Ready to focus?" : "Ready for a break?";

        updateTimerDisplay();
    });

    focusModeBtn.addEventListener("click", () => setMode("focus"));

    breakModeBtn.addEventListener("click", () => setMode("break"));

    updateTimerDisplay();
    updateStats();

});

document.addEventListener("DOMContentLoaded", () => {

    const themeSelect = document.getElementById("settings-theme");
    const reminderToggle = document.getElementById("settings-reminders");
    const resetButton = document.getElementById("settings-reset-data");

    if (!themeSelect) return;

    // LOAD SAVED THEME
    const savedTheme = localStorage.getItem("websiteTheme") || "dark";

    themeSelect.value = savedTheme;

    document.body.classList.toggle(
        "light-theme",
        savedTheme === "light"
    );

    // THEME SWITCHING
    themeSelect.addEventListener("change", () => {

        const selectedTheme = themeSelect.value;

        document.body.classList.toggle(
            "light-theme",
            selectedTheme === "light"
        );

        localStorage.setItem("websiteTheme", selectedTheme);
    });

    // LOAD REMINDER PREFERENCE
    if (reminderToggle) {

        reminderToggle.checked =
            localStorage.getItem("studyReminders") === "true";

        reminderToggle.addEventListener("change", () => {

            localStorage.setItem(
                "studyReminders",
                reminderToggle.checked
            );

        });
    }

    // RESET WEBSITE DATA
    if (resetButton) {

        resetButton.addEventListener("click", () => {

            const confirmed = confirm(
                "Are you sure? This will delete your saved planner tasks, learning goals and focus progress."
            );

            if (!confirmed) return;

            localStorage.removeItem("plannerTasks");
            localStorage.removeItem("learningGoals");
            localStorage.removeItem("focusData");

            alert("Website data has been reset.");

            location.reload();
        });
    }

});

document.addEventListener("DOMContentLoaded", () => {

    const profileCard = document.getElementById("profile-mini");
    const profileMenuBtn = document.getElementById("profile-menu-btn");
    const profileModal = document.getElementById("profile-modal");
    const profileCloseBtn = document.getElementById("profile-close-btn");
    const profileCancelBtn = document.getElementById("profile-cancel-btn");
    const profileForm = document.getElementById("profile-form");

    if (!profileCard || !profileModal || !profileForm) return;

    const nameInput = document.getElementById("profile-name");
    const collegeInput = document.getElementById("profile-college");
    const courseInput = document.getElementById("profile-course");
    const yearInput = document.getElementById("profile-year");
    const careerInput = document.getElementById("profile-career");
    const interestsInput = document.getElementById("profile-interests");

    const sidebarName = document.getElementById("sidebar-profile-name");
    const sidebarAvatar = document.getElementById("profile-avatar");
    const largeAvatar = document.getElementById("profile-large-avatar");

    let profileData = {};

    try {
        profileData = JSON.parse(localStorage.getItem("studentProfile")) || {};
    } catch (error) {
        profileData = {};
    }

    function updateProfileDisplay() {

        const name = profileData.name || "Student";
        const initial = name.charAt(0).toUpperCase();

        sidebarName.textContent = "Welcome, " + name;
        sidebarAvatar.textContent = initial;
        largeAvatar.textContent = initial;
    }

    function loadProfile() {

        nameInput.value = profileData.name || "";
        collegeInput.value = profileData.college || "";
        courseInput.value = profileData.course || "";
        yearInput.value = profileData.year || "";
        careerInput.value = profileData.career || "";
        interestsInput.value = profileData.interests || "";

        updateProfileDisplay();
    }

    function openProfile() {
        loadProfile();
        profileModal.classList.add("active");
    }

    function closeProfile() {
        profileModal.classList.remove("active");
    }

    // OPEN PROFILE
    profileCard.addEventListener("click", openProfile);

    profileMenuBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        openProfile();
    });

    // CLOSE PROFILE
    profileCloseBtn.addEventListener("click", closeProfile);
    profileCancelBtn.addEventListener("click", closeProfile);

    profileModal.addEventListener("click", (event) => {
        if (event.target === profileModal) {
            closeProfile();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeProfile();
        }
    });

    // SAVE PROFILE
    profileForm.addEventListener("submit", (event) => {

        event.preventDefault();

        profileData = {
            name: nameInput.value.trim(),
            college: collegeInput.value.trim(),
            course: courseInput.value.trim(),
            year: yearInput.value,
            career: careerInput.value.trim(),
            interests: interestsInput.value.trim()
        };

        localStorage.setItem(
            "studentProfile",
            JSON.stringify(profileData)
        );

        updateProfileDisplay();
        closeProfile();

        alert("Your profile has been saved successfully!");
    });

    loadProfile();

});
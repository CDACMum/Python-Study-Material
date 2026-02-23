// 🌟🌟🌟 PYTHON LEARNING HOME - ULTIMATE WELCOME GUIDE 🌟🌟🌟
// The most comprehensive beginner's welcome to Python programming!

const home = {
    title: "Welcome to Python",
    description: "Your Journey to Programming Mastery Starts Here!",
    breadcrumb: ["Home"],
    
    sections: [
        {
            id: "welcome",
            title: "Welcome to Python Programming!",
            content: `
                <h3>🎉 Welcome to Your Python Journey!</h3>
                
                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🚀</div>
                        <h4 class="beginner-tip-title">You're About to Learn the World's Most Popular Programming Language!</h4>
                    </div>
                    <p style="font-size: 18px; line-height: 1.9; color: var(--text-primary);">
                        Python is used by <strong>millions of programmers</strong> worldwide to:
                    </p>
                    <ul style="margin-left: 20px; font-size: 17px; line-height: 1.8; color: var(--text-primary);">
                        <li>🌐 <strong>Build websites</strong> - Instagram, Spotify, YouTube</li>
                        <li>🤖 <strong>Create AI & Machine Learning</strong> - ChatGPT, self-driving cars</li>
                        <li>📊 <strong>Analyze data</strong> - Scientists, businesses, researchers</li>
                        <li>🎮 <strong>Make games</strong> - Minecraft mods, game development</li>
                        <li>⚙️ <strong>Automate tasks</strong> - Save hours of repetitive work</li>
                        <li>📱 <strong>Build apps</strong> - Desktop and mobile applications</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 15px;">
                        <strong>And the best part?</strong> Python is <strong>beginner-friendly</strong>! 
                        If you can read English, you can learn Python! 🎯
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🌍 Python Powers the World!</h4>
                    <svg viewBox="0 0 900 600" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="600" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Companies & Projects Using Python
                        </text>
                        
                        <!-- Google -->
                        <rect x="50" y="70" width="250" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="175" y="105" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">Google</text>
                        <text x="175" y="135" text-anchor="middle" fill="#e2e8f0" font-size="14">YouTube, Search Engine,</text>
                        <text x="175" y="155" text-anchor="middle" fill="#e2e8f0" font-size="14">Google Cloud Platform</text>
                        
                        <!-- Netflix -->
                        <rect x="325" y="70" width="250" height="100" fill="#1e293b" stroke="#ef4444" stroke-width="3" rx="12"/>
                        <text x="450" y="105" text-anchor="middle" fill="#ef4444" font-size="22" font-weight="bold">Netflix</text>
                        <text x="450" y="135" text-anchor="middle" fill="#e2e8f0" font-size="14">Recommendation System,</text>
                        <text x="450" y="155" text-anchor="middle" fill="#e2e8f0" font-size="14">Data Analysis</text>
                        
                        <!-- NASA -->
                        <rect x="600" y="70" width="250" height="100" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="725" y="105" text-anchor="middle" fill="#3b82f6" font-size="22" font-weight="bold">NASA</text>
                        <text x="725" y="135" text-anchor="middle" fill="#e2e8f0" font-size="14">Space Exploration,</text>
                        <text x="725" y="155" text-anchor="middle" fill="#e2e8f0" font-size="14">Scientific Computing</text>
                        
                        <!-- Instagram -->
                        <rect x="50" y="195" width="250" height="100" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="12"/>
                        <text x="175" y="230" text-anchor="middle" fill="#ec4899" font-size="22" font-weight="bold">Instagram</text>
                        <text x="175" y="260" text-anchor="middle" fill="#e2e8f0" font-size="14">Entire Backend,</text>
                        <text x="175" y="280" text-anchor="middle" fill="#e2e8f0" font-size="14">Handles Billions of Users</text>
                        
                        <!-- Spotify -->
                        <rect x="325" y="195" width="250" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="450" y="230" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">Spotify</text>
                        <text x="450" y="260" text-anchor="middle" fill="#e2e8f0" font-size="14">Music Recommendations,</text>
                        <text x="450" y="280" text-anchor="middle" fill="#e2e8f0" font-size="14">Data Processing</text>
                        
                        <!-- Dropbox -->
                        <rect x="600" y="195" width="250" height="100" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="725" y="230" text-anchor="middle" fill="#3b82f6" font-size="22" font-weight="bold">Dropbox</text>
                        <text x="725" y="260" text-anchor="middle" fill="#e2e8f0" font-size="14">Desktop Client,</text>
                        <text x="725" y="280" text-anchor="middle" fill="#e2e8f0" font-size="14">Server Infrastructure</text>
                        
                        <!-- AI/ML -->
                        <rect x="50" y="320" width="390" height="100" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="245" y="355" text-anchor="middle" fill="#f59e0b" font-size="22" font-weight="bold">AI & Machine Learning</text>
                        <text x="245" y="385" text-anchor="middle" fill="#e2e8f0" font-size="14">ChatGPT, Tesla Autopilot, Medical Diagnosis,</text>
                        <text x="245" y="405" text-anchor="middle" fill="#e2e8f0" font-size="14">Image Recognition, Voice Assistants</text>
                        
                        <!-- Science -->
                        <rect x="460" y="320" width="390" height="100" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="12"/>
                        <text x="655" y="355" text-anchor="middle" fill="#8b5cf6" font-size="22" font-weight="bold">Scientific Research</text>
                        <text x="655" y="385" text-anchor="middle" fill="#e2e8f0" font-size="14">DNA Sequencing, Climate Models,</text>
                        <text x="655" y="405" text-anchor="middle" fill="#e2e8f0" font-size="14">Particle Physics, Drug Discovery</text>
                        
                        <!-- Stats Box -->
                        <rect x="50" y="445" width="800" height="130" fill="#1e293b" stroke="#818cf8" stroke-width="4" rx="15"/>
                        <text x="450" y="480" text-anchor="middle" fill="#10b981" font-size="24" font-weight="bold">
                            📊 Python by the Numbers
                        </text>
                        <text x="450" y="515" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            🌟 #1 Most Popular Programming Language (2024)
                        </text>
                        <text x="450" y="540" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            👥 15+ Million Developers Worldwide
                        </text>
                        <text x="450" y="565" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            💼 Highest Paying Programming Jobs ($120k+ average)
                        </text>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>🎯 Why Learn Python? The Ultimate Reasons!</h4>
                    <svg viewBox="0 0 900 700" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="700" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            10 Reasons Python is PERFECT for Beginners
                        </text>
                        
                        <!-- Reason 1 -->
                        <rect x="30" y="60" width="410" height="110" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="50" y="90" fill="#10b981" font-size="18" font-weight="bold">1️⃣ Easy to Read & Write</text>
                        <text x="50" y="115" fill="#e2e8f0" font-size="14">Looks like English! No weird symbols.</text>
                        <text x="50" y="135" fill="#cbd5e1" font-size="13">Example: print("Hello World")</text>
                        <text x="50" y="155" fill="#cbd5e1" font-size="12" style="font-style: italic;">vs C++: std::cout &lt;&lt; "Hello" &lt;&lt; std::endl;</text>
                        
                        <!-- Reason 2 -->
                        <rect x="460" y="60" width="410" height="110" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="480" y="90" fill="#3b82f6" font-size="18" font-weight="bold">2️⃣ Beginner-Friendly</text>
                        <text x="480" y="115" fill="#e2e8f0" font-size="14">Designed for learning programming</text>
                        <text x="480" y="135" fill="#cbd5e1" font-size="13">Fewer rules, more doing!</text>
                        <text x="480" y="155" fill="#cbd5e1" font-size="12" style="font-style: italic;">Perfect first language</text>
                        
                        <!-- Reason 3 -->
                        <rect x="30" y="185" width="410" height="110" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="50" y="215" fill="#f59e0b" font-size="18" font-weight="bold">3️⃣ Huge Job Market</text>
                        <text x="50" y="240" fill="#e2e8f0" font-size="14">Companies desperate for Python devs</text>
                        <text x="50" y="260" fill="#cbd5e1" font-size="13">Tech, Finance, Healthcare, Gaming</text>
                        <text x="50" y="280" fill="#10b981" font-size="12" font-weight="bold">Average Salary: $120,000+</text>
                        
                        <!-- Reason 4 -->
                        <rect x="460" y="185" width="410" height="110" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="480" y="215" fill="#ec4899" font-size="18" font-weight="bold">4️⃣ Massive Community</text>
                        <text x="480" y="240" fill="#e2e8f0" font-size="14">15M+ developers to help you</text>
                        <text x="480" y="260" fill="#cbd5e1" font-size="13">Tons of tutorials, forums, resources</text>
                        <text x="480" y="280" fill="#cbd5e1" font-size="12" style="font-style: italic;">Never stuck alone!</text>
                        
                        <!-- Reason 5 -->
                        <rect x="30" y="310" width="410" height="110" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="50" y="340" fill="#8b5cf6" font-size="18" font-weight="bold">5️⃣ Versatile - Do Anything!</text>
                        <text x="50" y="365" fill="#e2e8f0" font-size="14">Web, AI, Games, Science, Automation</text>
                        <text x="50" y="385" fill="#cbd5e1" font-size="13">One language, infinite possibilities</text>
                        <text x="50" y="405" fill="#cbd5e1" font-size="12" style="font-style: italic;">Jack of all trades, master of all!</text>
                        
                        <!-- Reason 6 -->
                        <rect x="460" y="310" width="410" height="110" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="480" y="340" fill="#06b6d4" font-size="18" font-weight="bold">6️⃣ Free & Open Source</text>
                        <text x="480" y="365" fill="#e2e8f0" font-size="14">No cost, ever. Runs anywhere.</text>
                        <text x="480" y="385" fill="#cbd5e1" font-size="13">Windows, Mac, Linux, Raspberry Pi</text>
                        <text x="480" y="405" fill="#10b981" font-size="12" font-weight="bold">100% FREE Forever!</text>
                        
                        <!-- Reason 7 -->
                        <rect x="30" y="435" width="410" height="110" fill="#1e293b" stroke="#f43f5e" stroke-width="3" rx="10"/>
                        <text x="50" y="465" fill="#f43f5e" font-size="18" font-weight="bold">7️⃣ Powerful Libraries</text>
                        <text x="50" y="490" fill="#e2e8f0" font-size="14">200,000+ ready-made tools</text>
                        <text x="50" y="510" fill="#cbd5e1" font-size="13">Don't reinvent the wheel!</text>
                        <text x="50" y="530" fill="#cbd5e1" font-size="12" style="font-style: italic;">Build complex apps in minutes</text>
                        
                        <!-- Reason 8 -->
                        <rect x="460" y="435" width="410" height="110" fill="#1e293b" stroke="#14b8a6" stroke-width="3" rx="10"/>
                        <text x="480" y="465" fill="#14b8a6" font-size="18" font-weight="bold">8️⃣ Cross-Platform</text>
                        <text x="480" y="490" fill="#e2e8f0" font-size="14">Write once, run anywhere</text>
                        <text x="480" y="510" fill="#cbd5e1" font-size="13">Same code on all devices</text>
                        <text x="480" y="530" fill="#cbd5e1" font-size="12" style="font-style: italic;">No platform lock-in!</text>
                        
                        <!-- Bottom Box -->
                        <rect x="30" y="560" width="840" height="120" fill="#1e293b" stroke="#818cf8" stroke-width="4" rx="12"/>
                        <text x="450" y="595" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">
                            🎓 Perfect for Students & Career Changers!
                        </text>
                        <text x="450" y="625" text-anchor="middle" fill="#e2e8f0" font-size="15">
                            🚀 Learn in weeks, not years • 💼 Land high-paying jobs • 🌟 Future-proof career
                        </text>
                        <text x="450" y="655" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">
                            "If you're going to learn ONE programming language, make it Python!" - Tech Industry
                        </text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">🎯</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">What Makes This Course Special?</h4>
                        <p style="font-size: 16px; line-height: 1.8;">
                            This isn't just another Python tutorial. We've designed this course with <strong>YOU</strong> in mind:
                        </p>
                        <ul style="font-size: 15px; line-height: 1.7; margin-left: 20px;">
                            <li>✨ <strong>Zero assumptions</strong> - Start from absolute zero</li>
                            <li>🎨 <strong>Visual learning</strong> - Diagrams, animations, colors</li>
                            <li>💻 <strong>Interactive coding</strong> - Type and run code instantly</li>
                            <li>🌈 <strong>Real-world examples</strong> - Not boring math problems</li>
                            <li>🎮 <strong>Practice exercises</strong> - Learn by doing</li>
                            <li>🧠 <strong>Gradual progression</strong> - Baby steps to mastery</li>
                            <li>💡 <strong>Clear explanations</strong> - No jargon, plain English</li>
                            <li>🎯 <strong>Project-based</strong> - Build real things</li>
                        </ul>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# YOUR VERY FIRST PYTHON PROGRAM!
# Let's make Python say hello to you!

print("=" * 60)
print("🎉 WELCOME TO PYTHON PROGRAMMING! 🎉")
print("=" * 60)
print()

# Change this to YOUR name!
your_name = "Alice"

print("Hello,", your_name + "!")
print("You're about to learn the most popular programming language!")
print()

# Python can do math!
print("Python is great at math:")
print("2 + 2 =", 2 + 2)
print("10 * 5 =", 10 * 5)
print()

# Python can work with text!
print("Python is great with text:")
message = "Python is AWESOME!"
print(message)
print(message.upper())
print(message.lower())
print()

# Python can make decisions!
age = 16
print("Python can make decisions:")
if age >= 13:
    print("You're old enough to learn Python!")
print()

print("=" * 60)
print("🚀 LET'S START YOUR JOURNEY! 🚀")
print("=" * 60)`,
                explanation: `🎉 <strong>Congratulations!</strong> You just ran your first Python program!<br><br>

<strong>What just happened?</strong><br>
• <code>print()</code> displays messages<br>
• <code>your_name = "Alice"</code> stores your name<br>
• Python did math calculations<br>
• Python worked with text<br>
• Python made decisions!<br><br>

<strong>Try This:</strong><br>
1. Change "Alice" to YOUR name<br>
2. Change the math problems<br>
3. Try your own messages!<br><br>

This is just the beginning! 🚀`
            }
        },

        {
            id: "learning-path",
            title: "Your Learning Path",
            content: `
                <h3>🗺️ Your Complete Learning Roadmap!</h3>
                
                <p style="font-size: 17px; line-height: 1.9;">
                    We've carefully designed a <strong>step-by-step path</strong> that takes you from 
                    complete beginner to confident Python programmer!
                </p>

                <div class="visual-container">
                    <h4>📚 Course Structure - From Zero to Hero!</h4>
                    <svg viewBox="0 0 900 1200" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="1200" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Complete Python Learning Path
                        </text>
                        
                        <!-- Level 1: Fundamentals -->
                        <rect x="50" y="70" width="800" height="180" fill="#1e293b" stroke="#10b981" stroke-width="4" rx="15"/>
                        <text x="450" y="105" text-anchor="middle" fill="#10b981" font-size="24" font-weight="bold">
                            🌱 LEVEL 1: Fundamentals (Weeks 1-2)
                        </text>
                        <text x="80" y="140" fill="#e2e8f0" font-size="16" font-weight="bold">What You'll Learn:</text>
                        <text x="100" y="165" fill="#e2e8f0" font-size="14">• Python Introduction - What is Python? Why Python?</text>
                        <text x="100" y="185" fill="#e2e8f0" font-size="14">• Python Syntax - How to write Python code</text>
                        <text x="100" y="205" fill="#e2e8f0" font-size="14">• Variables - Storing information</text>
                        <text x="100" y="225" fill="#e2e8f0" font-size="14">• Data Types - Numbers, text, true/false</text>
                        
                        <!-- Arrow -->
                        <path d="M 450 260 L 450 280" stroke="#818cf8" stroke-width="4" marker-end="url(#arrow)"/>
                        
                        <!-- Level 2: Control Flow -->
                        <rect x="50" y="290" width="800" height="180" fill="#1e293b" stroke="#3b82f6" stroke-width="4" rx="15"/>
                        <text x="450" y="325" text-anchor="middle" fill="#3b82f6" font-size="24" font-weight="bold">
                            🎯 LEVEL 2: Control Flow (Weeks 3-4)
                        </text>
                        <text x="80" y="360" fill="#e2e8f0" font-size="16" font-weight="bold">What You'll Learn:</text>
                        <text x="100" y="385" fill="#e2e8f0" font-size="14">• If Statements - Making decisions</text>
                        <text x="100" y="405" fill="#e2e8f0" font-size="14">• Loops - Repeating actions (for, while)</text>
                        <text x="100" y="425" fill="#e2e8f0" font-size="14">• Boolean Logic - True/False reasoning</text>
                        <text x="100" y="445" fill="#e2e8f0" font-size="14">• Pattern Matching - Advanced decisions</text>
                        
                        <!-- Arrow -->
                        <path d="M 450 480 L 450 500" stroke="#818cf8" stroke-width="4" marker-end="url(#arrow)"/>
                        
                        <!-- Level 3: Functions -->
                        <rect x="50" y="510" width="800" height="180" fill="#1e293b" stroke="#f59e0b" stroke-width="4" rx="15"/>
                        <text x="450" y="545" text-anchor="middle" fill="#f59e0b" font-size="24" font-weight="bold">
                            🔧 LEVEL 3: Functions & Modules (Weeks 5-6)
                        </text>
                        <text x="80" y="580" fill="#e2e8f0" font-size="16" font-weight="bold">What You'll Learn:</text>
                        <text x="100" y="605" fill="#e2e8f0" font-size="14">• Functions - Reusable code blocks</text>
                        <text x="100" y="625" fill="#e2e8f0" font-size="14">• Parameters & Returns - Input and output</text>
                        <text x="100" y="645" fill="#e2e8f0" font-size="14">• Lambda Functions - Quick functions</text>
                        <text x="100" y="665" fill="#e2e8f0" font-size="14">• Modules - Organizing code</text>
                        
                        <!-- Arrow -->
                        <path d="M 450 700 L 450 720" stroke="#818cf8" stroke-width="4" marker-end="url(#arrow)"/>
                        
                        <!-- Level 4: Data Structures -->
                        <rect x="50" y="730" width="800" height="180" fill="#1e293b" stroke="#ec4899" stroke-width="4" rx="15"/>
                        <text x="450" y="765" text-anchor="middle" fill="#ec4899" font-size="24" font-weight="bold">
                            📊 LEVEL 4: Data Structures (Weeks 7-8)
                        </text>
                        <text x="80" y="800" fill="#e2e8f0" font-size="16" font-weight="bold">What You'll Learn:</text>
                        <text x="100" y="825" fill="#e2e8f0" font-size="14">• Lists - Collections of items</text>
                        <text x="100" y="845" fill="#e2e8f0" font-size="14">• Dictionaries - Key-value pairs</text>
                        <text x="100" y="865" fill="#e2e8f0" font-size="14">• Sets & Tuples - Special collections</text>
                        <text x="100" y="885" fill="#e2e8f0" font-size="14">• List Comprehensions - Power tools</text>
                        
                        <!-- Arrow -->
                        <path d="M 450 920 L 450 940" stroke="#818cf8" stroke-width="4" marker-end="url(#arrow)"/>
                        
                        <!-- Level 5: Advanced -->
                        <rect x="50" y="950" width="800" height="180" fill="#1e293b" stroke="#8b5cf6" stroke-width="4" rx="15"/>
                        <text x="450" y="985" text-anchor="middle" fill="#8b5cf6" font-size="24" font-weight="bold">
                            🚀 LEVEL 5: Advanced Topics (Weeks 9-12)
                        </text>
                        <text x="80" y="1020" fill="#e2e8f0" font-size="16" font-weight="bold">What You'll Learn:</text>
                        <text x="100" y="1045" fill="#e2e8f0" font-size="14">• File Handling - Reading and writing files</text>
                        <text x="100" y="1065" fill="#e2e8f0" font-size="14">• Error Handling - Managing mistakes</text>
                        <text x="100" y="1085" fill="#e2e8f0" font-size="14">• Object-Oriented Programming - Classes & objects</text>
                        <text x="100" y="1105" fill="#e2e8f0" font-size="14">• Real Projects - Build complete applications!</text>
                        
                        <!-- Arrow marker -->
                        <defs>
                            <marker id="arrow" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                                <polygon points="0 0, 10 5, 0 10" fill="#818cf8"/>
                            </marker>
                        </defs>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        🎯 How to Use This Course
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Follow in Order</h5>
                            <p style="font-size: 15px; line-height: 1.7;">
                                Each lesson builds on previous ones. <strong>Don't skip ahead!</strong> 
                                We've carefully designed the sequence for maximum learning.
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Practice EVERYTHING</h5>
                            <p style="font-size: 15px; line-height: 1.7;">
                                Run every code example. Modify them. Break them! Learning happens 
                                through <strong>doing</strong>, not just reading.
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Complete ALL Exercises</h5>
                            <p style="font-size: 15px; line-height: 1.7;">
                                Don't just read solutions. Try solving them yourself first, 
                                even if it takes time. <strong>Struggling = Learning!</strong>
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Take Breaks</h5>
                            <p style="font-size: 15px; line-height: 1.7;">
                                Your brain needs time to process. Study for 45-60 minutes, 
                                then take a 10-minute break. <strong>Quality over quantity!</strong>
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">5</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Build Your Own Projects</h5>
                            <p style="font-size: 15px; line-height: 1.7;">
                                After each section, try building something on your own. 
                                Even simple projects reinforce learning <strong>massively!</strong>
                            </p>
                        </div>
                    </div>
                </div>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">⏰</div>
                        <h4 class="beginner-tip-title">Realistic Timeline</h4>
                    </div>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>📅 <strong>Beginner Path</strong> - 1-2 hours/day = 8-12 weeks</li>
                        <li>⚡ <strong>Intensive Path</strong> - 3-4 hours/day = 4-6 weeks</li>
                        <li>🎯 <strong>Weekend Warrior</strong> - Weekends only = 12-16 weeks</li>
                        <li>💪 <strong>Key Point</strong> - Consistency beats intensity!</li>
                    </ul>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 15px;">
                        <strong>Remember:</strong> Everyone learns at their own pace. Some concepts 
                        will click immediately, others will take time. That's completely normal! 🌟
                    </p>
                </div>
            `,
            interactiveExample: {
                code: `# ASSESS YOUR STARTING POINT!
# Run this to see what you already know

print("=" * 70)
print("🎯 PYTHON SKILLS ASSESSMENT")
print("=" * 70)
print()

# Question 1: Do you know what a variable is?
print("1. Variable Test:")
my_name = "Learner"
print("   Can you change 'Learner' to your name? Try it!")
print("   My name is:", my_name)
print()

# Question 2: Do you know about data types?
print("2. Data Types Test:")
age = 16              # Integer
height = 5.6          # Float
is_student = True     # Boolean
print("   Age:", age, type(age))
print("   Height:", height, type(height))
print("   Student?:", is_student, type(is_student))
print()

# Question 3: Do you know about if statements?
print("3. Decision Making Test:")
score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"
print("   Score:", score, "→ Grade:", grade)
print()

# Question 4: Do you know about loops?
print("4. Loop Test:")
print("   Counting to 5:")
for i in range(1, 6):
    print("   ", i)
print()

print("=" * 70)
print("📊 ASSESSMENT COMPLETE!")
print()
print("If this code makes sense → Skip to Level 2")
print("If this looks confusing → Perfect! Start at Level 1")
print("=" * 70)`,
                explanation: `🎯 <strong>Know Your Starting Point!</strong><br><br>

<strong>Results Guide:</strong><br>
✅ <strong>All made sense</strong> → You have some experience!<br>
🤔 <strong>Some made sense</strong> → Review fundamentals first<br>
❓ <strong>Nothing made sense</strong> → Perfect! You're in the right place!<br><br>

<strong>Next Steps:</strong><br>
1. Go to "Python Introduction"<br>
2. Learn one topic at a time<br>
3. Practice every example<br>
4. Build your confidence!<br><br>

No matter where you start, you WILL succeed! 🚀`
            }
        },

        {
            id: "getting-started",
            title: "Let's Get Started!",
            content: `
                <h3>🚀 Ready to Begin Your Journey?</h3>
                
                <div class="info-box">
                    <div class="box-icon">🎓</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">Three Simple Rules for Success</h4>
                        <ol style="font-size: 16px; line-height: 1.8; margin-left: 20px;">
                            <li><strong>Code Every Day</strong> - Even 15 minutes counts!</li>
                            <li><strong>Make Mistakes</strong> - Errors are your teachers!</li>
                            <li><strong>Build Things</strong> - Apply what you learn!</li>
                        </ol>
                        <p style="font-size: 16px; line-height: 1.8; margin-top: 15px;">
                            Follow these rules, and you <strong>will</strong> become a Python programmer. 
                            It's not about talent, it's about consistency! 💪
                        </p>
                    </div>
                </div>

                <div class="visual-container">
                    <h4>🎯 Your First Week Goals</h4>
                    <svg viewBox="0 0 900 400" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="400" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#10b981" font-size="24" font-weight="bold">
                            Week 1: Foundation Building
                        </text>
                        
                        <!-- Day 1-2 -->
                        <rect x="50" y="70" width="380" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="240" y="100" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">Day 1-2: Python Intro</text>
                        <text x="70" y="130" fill="#e2e8f0" font-size="14">✓ Understand what Python is</text>
                        <text x="70" y="150" fill="#e2e8f0" font-size="14">✓ Learn why Python is special</text>
                        <text x="70" y="170" fill="#e2e8f0" font-size="14">✓ Write your first program</text>
                        <text x="70" y="190" fill="#cbd5e1" font-size="12" style="font-style: italic;">Time: 2-3 hours</text>
                        
                        <!-- Day 3-4 -->
                        <rect x="470" y="70" width="380" height="130" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="660" y="100" text-anchor="middle" fill="#3b82f6" font-size="18" font-weight="bold">Day 3-4: Syntax Basics</text>
                        <text x="490" y="130" fill="#e2e8f0" font-size="14">✓ Master indentation rules</text>
                        <text x="490" y="150" fill="#e2e8f0" font-size="14">✓ Learn comments</text>
                        <text x="490" y="170" fill="#e2e8f0" font-size="14">✓ Understand statements</text>
                        <text x="490" y="190" fill="#cbd5e1" font-size="12" style="font-style: italic;">Time: 2-3 hours</text>
                        
                        <!-- Day 5-6 -->
                        <rect x="50" y="220" width="380" height="130" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="240" y="250" text-anchor="middle" fill="#f59e0b" font-size="18" font-weight="bold">Day 5-6: Variables</text>
                        <text x="70" y="280" fill="#e2e8f0" font-size="14">✓ Create and use variables</text>
                        <text x="70" y="300" fill="#e2e8f0" font-size="14">✓ Understand naming rules</text>
                        <text x="70" y="320" fill="#e2e8f0" font-size="14">✓ Practice assignments</text>
                        <text x="70" y="340" fill="#cbd5e1" font-size="12" style="font-style: italic;">Time: 2-3 hours</text>
                        
                        <!-- Day 7 -->
                        <rect x="470" y="220" width="380" height="130" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="660" y="250" text-anchor="middle" fill="#ec4899" font-size="18" font-weight="bold">Day 7: Review & Practice</text>
                        <text x="490" y="280" fill="#e2e8f0" font-size="14">✓ Review all concepts</text>
                        <text x="490" y="300" fill="#e2e8f0" font-size="14">✓ Complete exercises</text>
                        <text x="490" y="320" fill="#e2e8f0" font-size="14">✓ Build a mini project</text>
                        <text x="490" y="340" fill="#cbd5e1" font-size="12" style="font-style: italic;">Time: 3-4 hours</text>
                    </svg>
                </div>

                <div class="warning-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Important Mindset Tips!</h4>
                        <ul style="font-size: 15px; line-height: 1.7;">
                            <li>❌ <strong>Don't</strong> expect to understand everything immediately</li>
                            <li>✅ <strong>Do</strong> embrace confusion as part of learning</li>
                            <li>❌ <strong>Don't</strong> skip exercises thinking you "get it"</li>
                            <li>✅ <strong>Do</strong> type every code example yourself</li>
                            <li>❌ <strong>Don't</strong> compare your progress to others</li>
                            <li>✅ <strong>Do</strong> celebrate small victories</li>
                            <li>❌ <strong>Don't</strong> give up when stuck</li>
                            <li>✅ <strong>Do</strong> take breaks and come back fresh</li>
                        </ul>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# YOUR COMMITMENT CODE!
# Personalize this and run it to start your journey!

print("=" * 70)
print("🌟 MY PYTHON LEARNING COMMITMENT 🌟")
print("=" * 70)
print()

# Personalize these!
name = "Future Python Developer"  # Change this!
goal = "Build awesome projects"    # Change this!
weeks = 12                         # How long will you commit?
hours_per_week = 10                # How many hours per week?

print("I,", name + ", commit to learning Python!")
print()
print("My Goal:", goal)
print("Timeline:", weeks, "weeks")
print("Time Investment:", hours_per_week, "hours/week")
print("Total Investment:", weeks * hours_per_week, "hours")
print()

# Calculate progress milestones
week_4 = "Variables, Data Types, Syntax"
week_8 = "Control Flow, Functions, Lists"
week_12 = "Full Projects, Real Applications"

print("📅 MY MILESTONES:")
print("  Week 4:", week_4)
print("  Week 8:", week_8)
print("  Week", str(weeks) + ":", week_12)
print()

print("=" * 70)
print("🚀 TODAY IS DAY 1 OF MY PYTHON JOURNEY! 🚀")
print("=" * 70)
print()
print("Next Step: Click 'Python Introduction' in the sidebar →")
print("Let's do this! 💪")`,
                explanation: `🎯 <strong>Your Journey Starts NOW!</strong><br><br>

<strong>What You Just Did:</strong><br>
• Made a public commitment to yourself<br>
• Set clear goals and timeline<br>
• Visualized your milestones<br>
• Took the first step!<br><br>

<strong>Next Actions:</strong><br>
1. Save this code somewhere<br>
2. Click "Python Introduction" in sidebar<br>
3. Start Lesson 1<br>
4. Begin your transformation!<br><br>

Remember: Every expert was once a beginner. You've got this! 🌟`
            }
        }
    ],

    practiceExercises: [
        {
            id: "ex1",
            difficulty: "Easy",
            title: "Exercise 1: Personalize Your Welcome",
            description: "Make Python greet you personally!",
            instructions: `
                <p style="font-size: 16px;">
                    Modify the code to:
                    <br>1. Use YOUR name
                    <br>2. Add YOUR age
                    <br>3. Print YOUR favorite hobby
                </p>
            `,
            starterCode: `# Personalize this!

name = "Student"
age = 0
hobby = "hobby"

# Print a nice message
`,
            solution: `# Personalized Welcome - SOLUTION

name = "Alice"
age = 16
hobby = "coding"

print("Hello! My name is", name)
print("I am", age, "years old")
print("I love", hobby)
print()
print("I'm learning Python to build amazing things!")`,
            explanation: "Perfect! You just personalized your first Python program! 🎉"
        },

        {
            id: "ex2",
            difficulty: "Easy",
            title: "Exercise 2: Why Python?",
            description: "List YOUR reasons for learning Python",
            starterCode: `# Why are YOU learning Python?

reason1 = "your reason here"
reason2 = "your reason here"
reason3 = "your reason here"

# Print your reasons
`,
            solution: `# My Python Reasons - SOLUTION

reason1 = "To build my own apps"
reason2 = "To get a high-paying job"
reason3 = "To automate boring tasks"

print("Why I'm Learning Python:")
print("1.", reason1)
print("2.", reason2)
print("3.", reason3)
print()
print("Let's make it happen! 🚀")`,
            explanation: "Great! Having clear reasons keeps you motivated! 💪"
        },

        {
            id: "ex3",
            difficulty: "Medium",
            title: "Exercise 3: Goal Calculator",
            description: "Calculate your learning timeline",
            starterCode: `# Learning Timeline Calculator

hours_per_day = 0
days_per_week = 0
weeks_to_goal = 0

# Calculate total hours
# Print your commitment
`,
            solution: `# Learning Timeline - SOLUTION

hours_per_day = 2
days_per_week = 5
weeks_to_goal = 12

hours_per_week = hours_per_day * days_per_week
total_hours = hours_per_week * weeks_to_goal

print("My Learning Plan:")
print("Hours per day:", hours_per_day)
print("Days per week:", days_per_week)
print("Weeks to goal:", weeks_to_goal)
print()
print("Total commitment:", total_hours, "hours")
print("That's", total_hours / 24, "full days!")
print()
print("I can do this! 💪")`,
            explanation: "Excellent! You calculated your commitment! Keep going! 🎯"
        }
    ],

    summary: `
        <h3>🎉 Welcome Aboard!</h3>
        
        <div class="info-box">
            <div class="box-icon">🚀</div>
            <div class="box-content">
                <h4 style="font-size: 20px;">You're Ready to Start!</h4>
                <p style="font-size: 16px; line-height: 1.8;">
                    You now understand:
                </p>
                <ul style="font-size: 15px; line-height: 1.7; margin-left: 20px;">
                    <li>✅ Why Python is perfect for beginners</li>
                    <li>✅ What you'll learn in this course</li>
                    <li>✅ How to approach learning effectively</li>
                    <li>✅ Your complete learning roadmap</li>
                </ul>
                <p style="font-size: 17px; line-height: 1.8; margin-top: 15px; font-weight: bold; color: var(--success);">
                    Next Step: Click "Python Introduction" in the sidebar to begin! →
                </p>
            </div>
        </div>
    `
};

console.log("✅ Home module loaded!");
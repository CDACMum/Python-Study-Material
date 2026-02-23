// 🌟🌟🌟 PYTHON INTRODUCTION - ULTIMATE COMPLETE GUIDE 🌟🌟🌟
// The most comprehensive beginner's introduction to Python!

var intro = {
    title: "Python Introduction",
    description: "Everything You Need to Know About Python",
    breadcrumb: ["Getting Started", "Python Introduction"],
    
    sections: [
        {
            id: "what-is-python",
            title: "What is Python?",
            content: `
                <h3>🐍 What Exactly IS Python?</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Python is a <strong>high-level programming language</strong> that lets you tell computers 
                    what to do using instructions that look almost like English!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🎭</div>
                        <h4 class="beginner-tip-title">Think of Python as a Translator!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        Imagine you want to tell a computer to display "Hello World". Different languages do it differently:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>🐍 <strong>Python:</strong> <code>print("Hello World")</code> ← Simple!</li>
                        <li>☕ <strong>Java:</strong> <code>System.out.println("Hello World");</code></li>
                        <li>⚙️ <strong>C++:</strong> <code>std::cout &lt;&lt; "Hello World" &lt;&lt; std::endl;</code></li>
                        <li>🔷 <strong>C:</strong> <code>printf("Hello World\n");</code></li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 15px;">
                        <strong>See the difference?</strong> Python is the closest to plain English! 🎯
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🔍 What Makes Python Special?</h4>
                    <svg viewBox="0 0 900 550" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="550" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Python's Superpowers
                        </text>
                        
                        <!-- High-Level -->
                        <rect x="50" y="70" width="380" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="240" y="105" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            1️⃣ High-Level Language
                        </text>
                        <text x="70" y="135" fill="#e2e8f0" font-size="15">• Reads like English</text>
                        <text x="70" y="160" fill="#e2e8f0" font-size="15">• Hides complex details</text>
                        <text x="70" y="185" fill="#cbd5e1" font-size="13" style="font-style: italic;">
                            You focus on WHAT, not HOW
                        </text>
                        
                        <!-- Interpreted -->
                        <rect x="470" y="70" width="380" height="130" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="660" y="105" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">
                            2️⃣ Interpreted Language
                        </text>
                        <text x="490" y="135" fill="#e2e8f0" font-size="15">• Runs line-by-line</text>
                        <text x="490" y="160" fill="#e2e8f0" font-size="15">• No compilation needed</text>
                        <text x="490" y="185" fill="#cbd5e1" font-size="13" style="font-style: italic;">
                            Write → Run → See results instantly!
                        </text>
                        
                        <!-- Dynamically Typed -->
                        <rect x="50" y="220" width="380" height="130" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="240" y="255" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">
                            3️⃣ Dynamically Typed
                        </text>
                        <text x="70" y="285" fill="#e2e8f0" font-size="15">• Auto-detects data types</text>
                        <text x="70" y="310" fill="#e2e8f0" font-size="15">• No type declarations</text>
                        <text x="70" y="335" fill="#cbd5e1" font-size="13" style="font-style: italic;">
                            x = 5 → Python knows it's a number!
                        </text>
                        
                        <!-- Multi-Paradigm -->
                        <rect x="470" y="220" width="380" height="130" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="12"/>
                        <text x="660" y="255" text-anchor="middle" fill="#ec4899" font-size="20" font-weight="bold">
                            4️⃣ Multi-Paradigm
                        </text>
                        <text x="490" y="285" fill="#e2e8f0" font-size="15">• Object-Oriented</text>
                        <text x="490" y="310" fill="#e2e8f0" font-size="15">• Functional</text>
                        <text x="490" y="335" fill="#cbd5e1" font-size="13" style="font-style: italic;">
                            Write code YOUR way!
                        </text>
                        
                        <!-- Cross-Platform -->
                        <rect x="50" y="370" width="380" height="130" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="12"/>
                        <text x="240" y="405" text-anchor="middle" fill="#8b5cf6" font-size="20" font-weight="bold">
                            5️⃣ Cross-Platform
                        </text>
                        <text x="70" y="435" fill="#e2e8f0" font-size="15">• Windows, Mac, Linux</text>
                        <text x="70" y="460" fill="#e2e8f0" font-size="15">• Same code everywhere</text>
                        <text x="70" y="485" fill="#cbd5e1" font-size="13" style="font-style: italic;">
                            Write once, run anywhere! 🌍
                        </text>
                        
                        <!-- Batteries Included -->
                        <rect x="470" y="370" width="380" height="130" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="12"/>
                        <text x="660" y="405" text-anchor="middle" fill="#06b6d4" font-size="20" font-weight="bold">
                            6️⃣ "Batteries Included"
                        </text>
                        <text x="490" y="435" fill="#e2e8f0" font-size="15">• Huge standard library</text>
                        <text x="490" y="460" fill="#e2e8f0" font-size="15">• 200,000+ packages</text>
                        <text x="490" y="485" fill="#cbd5e1" font-size="13" style="font-style: italic;">
                            Tools for everything built-in!
                        </text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">🎯</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">Python in Simple Terms</h4>
                        <p style="font-size: 16px; line-height: 1.8;">
                            <strong>Python is a tool that lets you:</strong>
                        </p>
                        <ul style="font-size: 15px; line-height: 1.7; margin-left: 20px;">
                            <li>💻 Give instructions to computers</li>
                            <li>🔨 Build software, websites, and apps</li>
                            <li>🤖 Create AI and automation</li>
                            <li>📊 Analyze and visualize data</li>
                            <li>🎮 Make games and interactive programs</li>
                            <li>🌐 Connect different systems together</li>
                        </ul>
                        <p style="font-size: 16px; line-height: 1.8; margin-top: 15px;">
                            All using code that's <strong>easy to read and write</strong>!
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# HELLO PYTHON! Your first program!

print("=" * 60)
print("🐍 WELCOME TO PYTHON! 🐍")
print("=" * 60)
print()

# This is Python - simple and powerful!
print("Python can display text:")
print("Hello, World!")
print()

# Python can do math:
print("Python can do math:")
print("2 + 2 =", 2 + 2)
print("10 * 5 =", 10 * 5)
print("100 / 4 =", 100 / 4)
print()

# Python can work with names:
print("Python can work with data:")
name = "Python"
year = 1991
creator = "Guido van Rossum"

print("Language:", name)
print("Created:", year)
print("Creator:", creator)
print()

# Python can make decisions:
age = 16
print("Python can make decisions:")
if age >= 13:
    print("You can learn Python!")
print()

print("=" * 60)
print("That's Python - SIMPLE yet POWERFUL!")
print("=" * 60)`,
                explanation: `🎉 <strong>Your First Python Program!</strong><br><br>

<strong>What You Just Learned:</strong><br>
• <code>print()</code> displays messages<br>
• Python does math automatically<br>
• Variables store information<br>
• <code>if</code> makes decisions<br>
• Code reads top to bottom<br><br>

<strong>See How Easy?</strong><br>
No complicated setup, no weird syntax!<br>
Just plain, readable code! 🚀`
            }
        },

        {
            id: "python-history",
            title: "Python's History & Philosophy",
            content: `
                <h3>📚 The Python Story</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    Python was created in the late 1980s by <strong>Guido van Rossum</strong>, 
                    a Dutch programmer who wanted to make programming <strong>fun</strong> and <strong>easy</strong>!
                </p>

                <div class="visual-container">
                    <h4>🕰️ Python Timeline - From Birth to Dominance</h4>
                    <svg viewBox="0 0 900 800" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="800" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Python's Journey to #1
                        </text>
                        
                        <!-- Timeline Line -->
                        <line x1="100" y1="100" x2="100" y2="750" stroke="#818cf8" stroke-width="4"/>
                        
                        <!-- 1989 - Birth -->
                        <circle cx="100" cy="120" r="12" fill="#10b981"/>
                        <rect x="150" y="85" width="700" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="180" y="115" fill="#10b981" font-size="20" font-weight="bold">1989 - The Birth of Python</text>
                        <text x="180" y="140" fill="#e2e8f0" font-size="14">• Guido van Rossum starts Python as a hobby project</text>
                        <text x="180" y="160" fill="#e2e8f0" font-size="14">• Goal: Make programming accessible and fun</text>
                        <text x="180" y="175" fill="#cbd5e1" font-size="12" style="font-style: italic;">"I wanted to make a language everyone could use"</text>
                        
                        <!-- 1991 - First Release -->
                        <circle cx="100" cy="235" r="12" fill="#3b82f6"/>
                        <rect x="150" y="200" width="700" height="100" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="180" y="230" fill="#3b82f6" font-size="20" font-weight="bold">1991 - Python 0.9.0 Released</text>
                        <text x="180" y="255" fill="#e2e8f0" font-size="14">• First public release</text>
                        <text x="180" y="275" fill="#e2e8f0" font-size="14">• Already had functions, classes, exception handling</text>
                        <text x="180" y="290" fill="#cbd5e1" font-size="12" style="font-style: italic;">Named after Monty Python (the comedy group!)</text>
                        
                        <!-- 2000 - Python 2 -->
                        <circle cx="100" cy="350" r="12" fill="#f59e0b"/>
                        <rect x="150" y="315" width="700" height="100" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="180" y="345" fill="#f59e0b" font-size="20" font-weight="bold">2000 - Python 2.0</text>
                        <text x="180" y="370" fill="#e2e8f0" font-size="14">• List comprehensions introduced</text>
                        <text x="180" y="390" fill="#e2e8f0" font-size="14">• Garbage collection added</text>
                        <text x="180" y="405" fill="#cbd5e1" font-size="12" style="font-style: italic;">Python becomes serious for production</text>
                        
                        <!-- 2008 - Python 3 -->
                        <circle cx="100" cy="465" r="12" fill="#ec4899"/>
                        <rect x="150" y="430" width="700" height="100" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="180" y="460" fill="#ec4899" font-size="20" font-weight="bold">2008 - Python 3.0</text>
                        <text x="180" y="485" fill="#e2e8f0" font-size="14">• Major redesign for future-proofing</text>
                        <text x="180" y="505" fill="#e2e8f0" font-size="14">• Broke backward compatibility (controversial!)</text>
                        <text x="180" y="520" fill="#cbd5e1" font-size="12" style="font-style: italic;">"Python 3 is the future"</text>
                        
                        <!-- 2015 - Rise of AI -->
                        <circle cx="100" cy="580" r="12" fill="#8b5cf6"/>
                        <rect x="150" y="545" width="700" height="100" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="180" y="575" fill="#8b5cf6" font-size="20" font-weight="bold">2015-2020 - AI Revolution</text>
                        <text x="180" y="600" fill="#e2e8f0" font-size="14">• TensorFlow, PyTorch make Python THE AI language</text>
                        <text x="180" y="620" fill="#e2e8f0" font-size="14">• Data science explosion</text>
                        <text x="180" y="635" fill="#cbd5e1" font-size="12" style="font-style: italic;">Python becomes #1 language for ML/AI</text>
                        
                        <!-- 2024 - Today -->
                        <circle cx="100" cy="695" r="12" fill="#10b981"/>
                        <rect x="150" y="660" width="700" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="180" y="690" fill="#10b981" font-size="20" font-weight="bold">2024 - Python Dominance</text>
                        <text x="180" y="715" fill="#e2e8f0" font-size="14">• #1 Most Popular Programming Language</text>
                        <text x="180" y="735" fill="#e2e8f0" font-size="14">• 15M+ developers worldwide</text>
                        <text x="180" y="750" fill="#10b981" font-size="14" font-weight="bold">You're learning at the PERFECT time! 🚀</text>
                    </svg>
                </div>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🎭</div>
                        <h4 class="beginner-tip-title">Fun Fact: Why "Python"?</h4>
                    </div>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        Guido van Rossum named Python after <strong>"Monty Python's Flying Circus"</strong>, 
                        a British comedy show he loved! He wanted programming to be <strong>fun</strong>, 
                        not boring. That's why Python documentation has silly examples like "spam" and "eggs"!
                    </p>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 10px;">
                        🐍 The snake logo came later - but it fits perfectly! 🎯
                    </p>
                </div>

                <div class="info-box">
                    <div class="box-icon">💭</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">The Zen of Python - Python's Philosophy</h4>
                        <p style="font-size: 15px; line-height: 1.7;">
                            Python has a built-in philosophy called "The Zen of Python". Here are the key principles:
                        </p>
                        <ul style="font-size: 14px; line-height: 1.7; margin-left: 20px; margin-top: 10px;">
                            <li>✨ <strong>Beautiful is better than ugly</strong></li>
                            <li>📖 <strong>Explicit is better than implicit</strong></li>
                            <li>🎯 <strong>Simple is better than complex</strong></li>
                            <li>📚 <strong>Readability counts</strong></li>
                            <li>🚫 <strong>There should be one obvious way to do it</strong></li>
                            <li>⏰ <strong>Now is better than never</strong></li>
                        </ul>
                        <p style="font-size: 14px; line-height: 1.7; margin-top: 10px; font-style: italic;">
                            Type <code>import this</code> in Python to see the full Zen!
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# THE ZEN OF PYTHON!
# Run this to see Python's philosophy

print("=" * 70)
print("🧘 THE ZEN OF PYTHON 🧘")
print("=" * 70)
print()

# Here are the key principles
zen_principles = [
    "Beautiful is better than ugly",
    "Explicit is better than implicit",
    "Simple is better than complex",
    "Complex is better than complicated",
    "Readability counts",
    "There should be one obvious way to do it"
]

for principle in zen_principles:
    print("✨", principle)

print()
print("=" * 70)
print("These principles guide Python's design!")
print("They'll guide YOUR code too! 🎯")
print("=" * 70)
print()

# Python in action - Simple and readable!
print("Example of Python's simplicity:")
print()

# Create a list of numbers
numbers = [1, 2, 3, 4, 5]
print("Numbers:", numbers)

# Double each number - look how simple!
doubled = [n * 2 for n in numbers]
print("Doubled:", doubled)

print()
print("See? Simple and readable! That's Python! 🐍")`,
                explanation: `🧘 <strong>The Zen of Python!</strong><br><br>

<strong>Key Takeaways:</strong><br>
• Python values <strong>simplicity</strong><br>
• Code should be <strong>readable</strong><br>
• There's usually <strong>one best way</strong><br>
• Beautiful code is good code!<br><br>

These principles make Python perfect for beginners! 🌟`
            }
        },

        {
            id: "python-features",
            title: "Python's Key Features",
            content: `
                <h3>⭐ What Makes Python Amazing?</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    Let's dive deep into the features that make Python the world's favorite language!
                </p>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        🎯 Python's Superpowers Explained
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Easy to Learn & Read</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Python - looks like English!
if age >= 18:
    print("You can vote!")
    
# vs Java - more complex
if (age >= 18) {
    System.out.println("You can vote!");
}</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                Python's syntax is clean and intuitive. No semicolons, no curly braces in most cases!
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Dynamically Typed</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Python - no type declarations!
x = 5           # Python knows it's an integer
name = "Alice"  # Python knows it's a string
price = 9.99    # Python knows it's a float

# vs C - must declare types
int x = 5;
char* name = "Alice";
float price = 9.99;</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                Python figures out types automatically - less code, faster development!
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Interpreted (Not Compiled)</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Write Python code
print("Hello World")

# Run immediately - NO compilation!
# Just: python script.py

# vs C++ - must compile first
# 1. Write code
// 2. Compile: g++ program.cpp -o program
// 3. Run: ./program</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                Write code and run it instantly! No waiting for compilation.
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Massive Standard Library</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Need to work with dates?
import datetime
today = datetime.date.today()

# Need to download from web?
import requests
data = requests.get("https://api.example.com")

# Need to work with files?
with open("file.txt") as f:
    content = f.read()</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                200,000+ packages available - tools for EVERYTHING!
                            </p>
                        </div>
                    </div>
                </div>

                <div class="visual-container">
                    <h4>📊 Python vs Other Languages - Speed Comparison</h4>
                    <svg viewBox="0 0 900 400" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="400" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="24" font-weight="bold">
                            Development Speed (Time to Build Same App)
                        </text>
                        
                        <!-- Python -->
                        <rect x="50" y="80" width="200" height="60" fill="#10b981" rx="8"/>
                        <text x="150" y="115" text-anchor="middle" fill="white" font-size="18" font-weight="bold">Python</text>
                        <text x="150" y="165" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">1 Week</text>
                        
                        <!-- Java -->
                        <rect x="50" y="200" width="400" height="60" fill="#3b82f6" rx="8"/>
                        <text x="250" y="235" text-anchor="middle" fill="white" font-size="18" font-weight="bold">Java</text>
                        <text x="250" y="285" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">2 Weeks</text>
                        
                        <!-- C++ -->
                        <rect x="50" y="320" width="600" height="60" fill="#f59e0b" rx="8"/>
                        <text x="350" y="355" text-anchor="middle" fill="white" font-size="18" font-weight="bold">C++</text>
                        <text x="350" y="395" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">3 Weeks</text>
                    </svg>
                </div>
            `,
            interactiveExample: {
                code: `# PYTHON FEATURES IN ACTION!

print("=" * 70)
print("⭐ PYTHON'S SUPERPOWERS ⭐")
print("=" * 70)
print()

# 1. Dynamic Typing - No declarations!
print("1️⃣ DYNAMIC TYPING:")
x = 5
print("x =", x, "→ Type:", type(x))
x = "Now I'm text!"
print("x =", x, "→ Type:", type(x))
print("Python adapts automatically! 🔄")
print()

# 2. Simple Syntax
print("2️⃣ SIMPLE SYNTAX:")
numbers = [1, 2, 3, 4, 5]
doubled = [n * 2 for n in numbers]
print("Original:", numbers)
print("Doubled:", doubled)
print("One line of code! 🚀")
print()

# 3. Built-in Functions
print("3️⃣ BUILT-IN FUNCTIONS:")
words = ["python", "is", "awesome"]
print("Words:", words)
print("Uppercase:", [w.upper() for w in words])
print("Sorted:", sorted(words))
print("Joined:", " ".join(words))
print("So many tools included! 🛠️")
print()

# 4. Easy String Formatting
print("4️⃣ STRING FORMATTING:")
name = "Alice"
age = 16
print("Simple:", "My name is", name, "and I'm", age)
print("Better:", f"My name is {name} and I'm {age}")
print("Clean and readable! ✨")
print()

print("=" * 70)
print("These features make Python AMAZING! 🌟")
print("=" * 70)`,
                explanation: `⭐ <strong>Python's Features Shine!</strong><br><br>

<strong>You Just Saw:</strong><br>
• Dynamic typing in action<br>
• Simple, readable syntax<br>
• Powerful built-in functions<br>
• Clean string formatting<br><br>

<strong>The Result?</strong><br>
You write LESS code to do MORE! 💪`
            }
        },

        {
            id: "python-uses",
            title: "What Can Python Do?",
            content: `
                <h3>🌐 Python's Infinite Possibilities!</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    Python can do ANYTHING! Let's explore the amazing applications:
                </p>

                <div class="visual-container">
                    <h4>🎯 Python Application Areas</h4>
                    <svg viewBox="0 0 900 900" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="900" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            What Can You Build with Python?
                        </text>
                        
                        <!-- Web Development -->
                        <rect x="50" y="70" width="380" height="140" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="240" y="105" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            🌐 Web Development
                        </text>
                        <text x="70" y="135" fill="#e2e8f0" font-size="14">• Django, Flask frameworks</text>
                        <text x="70" y="155" fill="#e2e8f0" font-size="14">• Instagram, YouTube backend</text>
                        <text x="70" y="175" fill="#e2e8f0" font-size="14">• REST APIs, full websites</text>
                        <text x="70" y="195" fill="#10b981" font-size="13" font-weight="bold">Example: Social media platforms</text>
                        
                        <!-- Data Science -->
                        <rect x="470" y="70" width="380" height="140" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="660" y="105" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">
                            📊 Data Science & Analytics
                        </text>
                        <text x="490" y="135" fill="#e2e8f0" font-size="14">• Pandas, NumPy, Matplotlib</text>
                        <text x="490" y="155" fill="#e2e8f0" font-size="14">• Big data processing</text>
                        <text x="490" y="175" fill="#e2e8f0" font-size="14">• Data visualization</text>
                        <text x="490" y="195" fill="#3b82f6" font-size="13" font-weight="bold">Example: Netflix recommendations</text>
                        
                        <!-- AI/ML -->
                        <rect x="50" y="230" width="380" height="140" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="240" y="265" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">
                            🤖 AI & Machine Learning
                        </text>
                        <text x="70" y="295" fill="#e2e8f0" font-size="14">• TensorFlow, PyTorch</text>
                        <text x="70" y="315" fill="#e2e8f0" font-size="14">• ChatGPT, image recognition</text>
                        <text x="70" y="335" fill="#e2e8f0" font-size="14">• Self-driving cars</text>
                        <text x="70" y="355" fill="#f59e0b" font-size="13" font-weight="bold">Example: Facial recognition</text>
                        
                        <!-- Automation -->
                        <rect x="470" y="230" width="380" height="140" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="12"/>
                        <text x="660" y="265" text-anchor="middle" fill="#ec4899" font-size="20" font-weight="bold">
                            ⚙️ Automation & Scripting
                        </text>
                        <text x="490" y="295" fill="#e2e8f0" font-size="14">• Automate boring tasks</text>
                        <text x="490" y="315" fill="#e2e8f0" font-size="14">• Web scraping</text>
                        <text x="490" y="335" fill="#e2e8f0" font-size="14">• File management</text>
                        <text x="490" y="355" fill="#ec4899" font-size="13" font-weight="bold">Example: Email automation</text>
                        
                        <!-- Game Development -->
                        <rect x="50" y="390" width="380" height="140" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="12"/>
                        <text x="240" y="425" text-anchor="middle" fill="#8b5cf6" font-size="20" font-weight="bold">
                            🎮 Game Development
                        </text>
                        <text x="70" y="455" fill="#e2e8f0" font-size="14">• Pygame library</text>
                        <text x="70" y="475" fill="#e2e8f0" font-size="14">• 2D games, prototypes</text>
                        <text x="70" y="495" fill="#e2e8f0" font-size="14">• Game logic, AI</text>
                        <text x="70" y="515" fill="#8b5cf6" font-size="13" font-weight="bold">Example: Minecraft mods</text>
                        
                        <!-- Scientific Computing -->
                        <rect x="470" y="390" width="380" height="140" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="12"/>
                        <text x="660" y="425" text-anchor="middle" fill="#06b6d4" font-size="20" font-weight="bold">
                            🔬 Scientific Computing
                        </text>
                        <text x="490" y="455" fill="#e2e8f0" font-size="14">• SciPy, SymPy</text>
                        <text x="490" y="475" fill="#e2e8f0" font-size="14">• Research, simulations</text>
                        <text x="490" y="495" fill="#e2e8f0" font-size="14">• Physics, chemistry, biology</text>
                        <text x="490" y="515" fill="#06b6d4" font-size="13" font-weight="bold">Example: DNA sequencing</text>
                        
                        <!-- Desktop Apps -->
                        <rect x="50" y="550" width="380" height="140" fill="#1e293b" stroke="#f43f5e" stroke-width="3" rx="12"/>
                        <text x="240" y="585" text-anchor="middle" fill="#f43f5e" font-size="20" font-weight="bold">
                            💻 Desktop Applications
                        </text>
                        <text x="70" y="615" fill="#e2e8f0" font-size="14">• Tkinter, PyQt, Kivy</text>
                        <text x="70" y="635" fill="#e2e8f0" font-size="14">• Cross-platform GUIs</text>
                        <text x="70" y="655" fill="#e2e8f0" font-size="14">• Professional software</text>
                        <text x="70" y="675" fill="#f43f5e" font-size="13" font-weight="bold">Example: Dropbox client</text>
                        
                        <!-- IoT/Hardware -->
                        <rect x="470" y="550" width="380" height="140" fill="#1e293b" stroke="#14b8a6" stroke-width="3" rx="12"/>
                        <text x="660" y="585" text-anchor="middle" fill="#14b8a6" font-size="20" font-weight="bold">
                            🔌 IoT & Hardware
                        </text>
                        <text x="490" y="615" fill="#e2e8f0" font-size="14">• Raspberry Pi programming</text>
                        <text x="490" y="635" fill="#e2e8f0" font-size="14">• Arduino, MicroPython</text>
                        <text x="490" y="655" fill="#e2e8f0" font-size="14">• Smart devices</text>
                        <text x="490" y="675" fill="#14b8a6" font-size="13" font-weight="bold">Example: Home automation</text>
                        
                        <!-- Cyber Security -->
                        <rect x="50" y="710" width="380" height="140" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="240" y="745" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">
                            🔒 Cyber Security
                        </text>
                        <text x="70" y="775" fill="#e2e8f0" font-size="14">• Penetration testing</text>
                        <text x="70" y="795" fill="#e2e8f0" font-size="14">• Network analysis</text>
                        <text x="70" y="815" fill="#e2e8f0" font-size="14">• Security tools</text>
                        <text x="70" y="835" fill="#f59e0b" font-size="13" font-weight="bold">Example: Password crackers</text>
                        
                        <!-- Finance -->
                        <rect x="470" y="710" width="380" height="140" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="660" y="745" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            💰 Finance & Trading
                        </text>
                        <text x="490" y="775" fill="#e2e8f0" font-size="14">• Algorithmic trading</text>
                        <text x="490" y="795" fill="#e2e8f0" font-size="14">• Financial modeling</text>
                        <text x="490" y="815" fill="#e2e8f0" font-size="14">• Risk analysis</text>
                        <text x="490" y="835" fill="#10b981" font-size="13" font-weight="bold">Example: Stock trading bots</text>
                    </svg>
                </div>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">💡</div>
                        <h4 class="beginner-tip-title">Start with What Excites YOU!</h4>
                    </div>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        The best way to learn Python is to work on projects YOU care about:
                    </p>
                    <ul style="margin-left: 20px; font-size: 15px; line-height: 1.7; color: var(--text-primary);">
                        <li>❤️ <strong>Love games?</strong> Build games with Pygame!</li>
                        <li>📊 <strong>Like data?</strong> Analyze sports statistics!</li>
                        <li>🤖 <strong>Fascinated by AI?</strong> Train a chatbot!</li>
                        <li>🌐 <strong>Want a website?</strong> Learn Django/Flask!</li>
                    </ul>
                    <p style="font-size: 16px; line-height: 1.8; color: var(--text-primary); margin-top: 10px;">
                        <strong>Passion + Python = Unstoppable! 🚀</strong>
                    </p>
                </div>
            `,
            interactiveExample: {
                code: `# PYTHON POSSIBILITIES DEMO!

print("=" * 70)
print("🌐 WHAT CAN PYTHON DO? EVERYTHING!")
print("=" * 70)
print()

# 1. Web Development Simulation
print("1️⃣ WEB DEVELOPMENT:")
user_data = {
    "username": "alice",
    "email": "alice@example.com",
    "posts": 42
}
print("User Profile:", user_data)
print("This could be Instagram backend! 🌐")
print()

# 2. Data Analysis
print("2️⃣ DATA ANALYSIS:")
sales = [100, 150, 120, 180, 200]
print("Sales data:", sales)
print("Average:", sum(sales) / len(sales))
print("Best day:", max(sales))
print("This could analyze Netflix views! 📊")
print()

# 3. AI Simulation (Simple)
print("3️⃣ AI/MACHINE LEARNING:")
def predict_grade(hours_studied):
    if hours_studied >= 8:
        return "A"
    elif hours_studied >= 5:
        return "B"
    else:
        return "C"

print("Study 9 hours → Grade:", predict_grade(9))
print("Study 6 hours → Grade:", predict_grade(6))
print("This is how AI predictions work! 🤖")
print()

# 4. Automation
print("4️⃣ AUTOMATION:")
files = ["report.txt", "data.csv", "photo.jpg"]
for file in files:
    if file.endswith(".txt"):
        print(f"Processing text file: {file}")
print("Automate ANYTHING! ⚙️")
print()

# 5. Game Logic
print("5️⃣ GAME DEVELOPMENT:")
player_health = 100
damage = 25
player_health -= damage
print(f"Player took {damage} damage!")
print(f"Health remaining: {player_health}")
if player_health > 0:
    print("Player is still alive! 🎮")
print()

print("=" * 70)
print("Python does it ALL! Choose YOUR path! 🌟")
print("=" * 70)`,
                explanation: `🌐 <strong>Python's Versatility!</strong><br><br>

<strong>You Just Saw:</strong><br>
• Web backend (dictionaries)<br>
• Data analysis (math operations)<br>
• AI logic (decision making)<br>
• File automation (loops)<br>
• Game mechanics (variables)<br><br>

<strong>The Exciting Part?</strong><br>
All using the SAME basic Python skills! 💪`
            }
        },

        {
            id: "first-program",
            title: "Your First Python Program",
            content: `
                <h3>🎯 Let's Write Real Code!</h3>
                
                <p style="font-size: 18px; line-height: 1.9;">
                    It's time to write your VERY FIRST Python program! Let's build something fun!
                </p>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        🚀 Creating Your First Program - Step by Step
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">The Classic: "Hello, World!"</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Your first Python program!
print("Hello, World!")

# That's it! Run it!</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                <strong>Explanation:</strong><br>
                                • <code>print()</code> is a function that displays text<br>
                                • Text goes inside quotes: "..." or '...'<br>
                                • Run it and see the magic! ✨
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Make It Personal!</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Personalized greeting
name = "Alice"
print("Hello,", name)
print("Welcome to Python programming!")

# Try changing "Alice" to YOUR name!</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                <strong>Explanation:</strong><br>
                                • <code>name = "Alice"</code> creates a variable<br>
                                • Variables store information<br>
                                • Use them anywhere in your code!
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Add Some Math!</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Python can do math!
print("Python can calculate:")
print("10 + 5 =", 10 + 5)
print("20 - 8 =", 20 - 8)
print("6 * 7 =", 6 * 7)
print("100 / 4 =", 100 / 4)

# Python is a calculator!</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                <strong>Explanation:</strong><br>
                                • Python does math automatically<br>
                                • Use +, -, *, / operators<br>
                                • Results show instantly!
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Build a Mini Calculator!</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Your first calculator!
num1 = 15
num2 = 3

print("Number 1:", num1)
print("Number 2:", num2)
print()
print("Addition:", num1 + num2)
print("Subtraction:", num1 - num2)
print("Multiplication:", num1 * num2)
print("Division:", num1 / num2)

# Change the numbers and see different results!</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                <strong>Explanation:</strong><br>
                                • Variables can hold numbers<br>
                                • Perform operations on variables<br>
                                • You just built a calculator! 🎉
                            </p>
                        </div>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">Common Beginner Mistakes (And How to Avoid Them!)</h4>
                        <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px; font-size: 14px;">
# ❌ WRONG - Missing quotes
print(Hello)  # Error! Python doesn't know what Hello is

# ✅ CORRECT
print("Hello")


# ❌ WRONG - Typo in function name
prnit("Hello")  # Error! It's "print" not "prnit"

# ✅ CORRECT
print("Hello")


# ❌ WRONG - Missing closing quote
print("Hello)  # Error! Need closing quote

# ✅ CORRECT
print("Hello")</pre>
                        <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                            <strong>Pro Tip:</strong> Read error messages! They tell you exactly what's wrong! 🔍
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# YOUR FIRST COMPLETE PYTHON PROGRAM!
# Run this and see what happens!

print("=" * 70)
print("🎉 MY FIRST PYTHON PROGRAM! 🎉")
print("=" * 70)
print()

# Step 1: Introduction
print("Step 1: Hello World!")
print("Hello, World!")
print("I just wrote my first line of code! 🚀")
print()

# Step 2: Personal Information
print("Step 2: About Me")
name = "Python Learner"  # Change this to YOUR name!
age = 16                 # Change this to YOUR age!
print("My name is:", name)
print("I am", age, "years old")
print("I'm learning Python! 🐍")
print()

# Step 3: Math Magic
print("Step 3: Python Math")
print("Python is a calculator:")
print("What's 42 + 18?", 42 + 18)
print("What's 100 - 37?", 100 - 37)
print("What's 12 * 8?", 12 * 8)
print("What's 144 / 12?", 144 / 12)
print()

# Step 4: Your First Calculator
print("Step 4: My Calculator")
number1 = 25
number2 = 5
print("Number 1:", number1)
print("Number 2:", number2)
print("Addition:", number1 + number2)
print("Subtraction:", number1 - number2)
print("Multiplication:", number1 * number2)
print("Division:", number1 / number2)
print()

# Step 5: Fun Fact
print("Step 5: Fun Fact!")
print("Did you know?")
print("Instagram's backend is written in Python!")
print("You're learning the same language pros use! 💪")
print()

# Finale
print("=" * 70)
print("🌟 PROGRAM COMPLETE! 🌟")
print("=" * 70)
print()
print("Congratulations! You're officially a Python programmer!")
print("Next: Learn more Python concepts →")`,
                explanation: `🎉 <strong>YOU DID IT!</strong><br><br>

<strong>What You Just Accomplished:</strong><br>
• Wrote your first complete program<br>
• Used print() function<br>
• Created variables<br>
• Performed math operations<br>
• Made a working calculator!<br><br>

<strong>Next Steps:</strong><br>
1. Change the values and run again<br>
2. Add your own messages<br>
3. Try different math problems<br>
4. Celebrate your success! 🎊<br><br>

You're now a PYTHON PROGRAMMER! 🐍`
            }
        }
    ],

    practiceExercises: [
        {
            id: "ex1",
            difficulty: "Easy",
            title: "Exercise 1: Personalized Greeting",
            description: "Create a program that greets you personally!",
            instructions: `
                <p style="font-size: 16px;">
                    Create variables for your name, age, and city.
                    Then print a personalized greeting message!
                </p>
            `,
            starterCode: `# Personalized Greeting

name = ""
age = 0
city = ""

# Print a greeting using these variables
`,
            solution: `# Personalized Greeting - SOLUTION

name = "Alice"
age = 16
city = "New York"

print("Hello! My name is", name)
print("I am", age, "years old")
print("I live in", city)
print("I'm learning Python! 🐍")`,
            explanation: "Perfect! You created your first personalized program! 🎉"
        },

        {
            id: "ex2",
            difficulty: "Easy",
            title: "Exercise 2: Simple Math",
            description: "Build a basic calculator!",
            starterCode: `# Simple Calculator

a = 10
b = 5

# Print all math operations
`,
            solution: `# Simple Calculator - SOLUTION

a = 10
b = 5

print("a =", a)
print("b =", b)
print()
print("a + b =", a + b)
print("a - b =", a - b)
print("a * b =", a * b)
print("a / b =", a / b)`,
            explanation: "Excellent! You built a calculator! 🎯"
        },

        {
            id: "ex3",
            difficulty: "Medium",
            title: "Exercise 3: Age Calculator",
            description: "Calculate years until a milestone!",
            starterCode: `# Age Milestone Calculator

current_age = 16
milestone_age = 18

# Calculate years remaining
# Print the result
`,
            solution: `# Age Milestone - SOLUTION

current_age = 16
milestone_age = 18

years_remaining = milestone_age - current_age

print("Current age:", current_age)
print("Milestone age:", milestone_age)
print("Years remaining:", years_remaining)
print()
if years_remaining > 0:
    print("You'll reach", milestone_age, "in", years_remaining, "years!")
else:
    print("You've already reached this milestone!")`,
            explanation: "Great! You combined variables and math! 💪"
        },

        {
            id: "ex4",
            difficulty: "Medium",
            title: "Exercise 4: About Me Page",
            description: "Create a complete profile!",
            starterCode: `# About Me Profile

# Add your information
name = ""
age = 0
hobby = ""
favorite_subject = ""
goal = ""

# Print a nice profile
`,
            solution: `# About Me Profile - SOLUTION

name = "Alice"
age = 16
hobby = "coding"
favorite_subject = "Math"
goal = "Become a software developer"

print("=" * 50)
print("ABOUT ME")
print("=" * 50)
print()
print("Name:", name)
print("Age:", age)
print("Hobby:", hobby)
print("Favorite Subject:", favorite_subject)
print("Goal:", goal)
print()
print("=" * 50)
print("I'm learning Python to achieve my goal!")
print("=" * 50)`,
            explanation: "Amazing! You created a complete profile page! 🌟"
        },

        {
            id: "ex5",
            difficulty: "Hard",
            title: "Exercise 5: Shopping Calculator",
            description: "Calculate total with tax!",
            starterCode: `# Shopping Calculator

price1 = 0
price2 = 0
price3 = 0
tax_rate = 0.08  # 8% tax

# Calculate subtotal
# Calculate tax
# Calculate total
# Print results
`,
            solution: `# Shopping Calculator - SOLUTION

price1 = 19.99
price2 = 34.50
price3 = 12.75
tax_rate = 0.08

subtotal = price1 + price2 + price3
tax = subtotal * tax_rate
total = subtotal + tax

print("SHOPPING RECEIPT")
print("=" * 40)
print("Item 1: $" + str(price1))
print("Item 2: $" + str(price2))
print("Item 3: $" + str(price3))
print("-" * 40)
print("Subtotal: $" + str(round(subtotal, 2)))
print("Tax (8%): $" + str(round(tax, 2)))
print("=" * 40)
print("TOTAL: $" + str(round(total, 2)))
print("=" * 40)`,
            explanation: "INCREDIBLE! You built a real shopping calculator! 🛒"
        }
    ],

    summary: `
        <h3>🎉 Python Introduction Complete!</h3>
        
        <div class="info-box">
            <div class="box-icon">🎓</div>
            <div class="box-content">
                <h4 style="font-size: 20px;">What You've Learned</h4>
                <ul style="font-size: 15px; line-height: 1.7; margin-left: 20px;">
                    <li>✅ What Python is and why it's special</li>
                    <li>✅ Python's history and philosophy</li>
                    <li>✅ Python's key features</li>
                    <li>✅ What you can build with Python</li>
                    <li>✅ How to write your first program</li>
                    <li>✅ Basic variables and math</li>
                </ul>
                <p style="font-size: 17px; line-height: 1.8; margin-top: 15px; font-weight: bold; color: var(--success);">
                    Next Step: Click "Python Syntax" to learn the rules! →
                </p>
            </div>
        </div>
    `
};

console.log("✅ Python Introduction module loaded!");
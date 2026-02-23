// 🌟🌟🌟 PYTHON STRINGS - ULTIMATE MEGA COMPREHENSIVE GUIDE 🌟🌟🌟
// The most detailed, beginner-friendly guide to strings ever created!
// Featuring: Storylines, Memory Management, Animations, Real Scenarios, 20+ Exercises!

var strings = {
    title: "Python Strings - Complete Mastery",
    description: "Master Text Manipulation with Sarah's Text Adventure!",
    breadcrumb: ["Data Types", "Strings"],
    
    sections: [
        {
            id: "strings-story-intro",
            title: "📖 Sarah's Text Adventure - Introduction",
            content: `
                <h3>🎭 Welcome to Sarah's Text Adventure!</h3>
                
                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">📚</div>
                        <h4 class="beginner-tip-title">Meet Sarah - Your String Learning Guide!</h4>
                    </div>
                    <p style="font-size: 18px; line-height: 1.9; color: var(--text-primary);">
                        Sarah is a 16-year-old who just discovered programming. She wants to build a 
                        text-based adventure game, but she needs to master <strong>strings</strong> first!
                    </p>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 10px;">
                        Throughout this guide, Sarah will teach you everything about strings by showing 
                        you how she uses them in her game. You'll learn:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>📝 <strong>What strings are</strong> and how Python stores them in memory</li>
                        <li>🔤 <strong>Creating and manipulating text</strong> for game dialogues</li>
                        <li>✂️ <strong>Slicing and indexing</strong> to process player commands</li>
                        <li>🛠️ <strong>String methods</strong> to format game messages</li>
                        <li>💾 <strong>Memory management</strong> - how Python handles text efficiently</li>
                        <li>🎮 <strong>Real scenarios</strong> - actual game development tasks</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 15px;">
                        <strong>Let's join Sarah on her journey to string mastery!</strong> 🚀
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🎮 Sarah's Text Adventure Game Preview</h4>
                    <svg viewBox="0 0 900 500" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="500" fill="#0f172a"/>
                        
                        <!-- Title -->
                        <text x="450" y="40" text-anchor="middle" fill="#818cf8" font-size="28" font-weight="bold">
                            Sarah's Game: "The Python Quest"
                        </text>
                        
                        <!-- Game Console -->
                        <rect x="50" y="70" width="800" height="400" fill="#1a1a2e" stroke="#10b981" stroke-width="3" rx="10"/>
                        
                        <!-- Game Text -->
                        <text x="70" y="110" fill="#10b981" font-size="16" font-family="monospace">
                            &gt; Welcome to The Python Quest!
                        </text>
                        <text x="70" y="140" fill="#e2e8f0" font-size="14" font-family="monospace">
                            You find yourself in a dark forest...
                        </text>
                        <text x="70" y="165" fill="#e2e8f0" font-size="14" font-family="monospace">
                            A mysterious wizard appears!
                        </text>
                        <text x="70" y="190" fill="#f59e0b" font-size="14" font-family="monospace">
                            Wizard: "Greetings, brave adventurer!"
                        </text>
                        <text x="70" y="215" fill="#f59e0b" font-size="14" font-family="monospace">
                            Wizard: "What is your name?"
                        </text>
                        <text x="70" y="245" fill="#10b981" font-size="14" font-family="monospace">
                            &gt; Enter your name: Sarah
                        </text>
                        <text x="70" y="275" fill="#f59e0b" font-size="14" font-family="monospace">
                            Wizard: "Welcome, SARAH! Your quest begins..."
                        </text>
                        <text x="70" y="305" fill="#e2e8f0" font-size="14" font-family="monospace">
                            You have 3 paths ahead:
                        </text>
                        <text x="90" y="330" fill="#3b82f6" font-size="14" font-family="monospace">
                            [1] Go NORTH to the Castle
                        </text>
                        <text x="90" y="355" fill="#3b82f6" font-size="14" font-family="monospace">
                            [2] Go EAST to the Village  
                        </text>
                        <text x="90" y="380" fill="#3b82f6" font-size="14" font-family="monospace">
                            [3] Go SOUTH to the Lake
                        </text>
                        <text x="70" y="410" fill="#10b981" font-size="14" font-family="monospace">
                            &gt; What do you choose? _
                        </text>
                        
                        <!-- Code Highlight -->
                        <text x="450" y="460" text-anchor="middle" fill="#f59e0b" font-size="15" font-style="italic">
                            Every message here is a STRING! Let's learn how to create them! 🎯
                        </text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">What You'll Build By the End</h4>
                        <p style="font-size: 16px; line-height: 1.8;">
                            By the end of this guide, you'll be able to:
                        </p>
                        <ul style="font-size: 15px; line-height: 1.7; margin-left: 20px;">
                            <li>✅ Create interactive dialogues like Sarah's game</li>
                            <li>✅ Process and validate user input</li>
                            <li>✅ Format text beautifully with colors and styles</li>
                            <li>✅ Manipulate text data efficiently</li>
                            <li>✅ Understand how Python manages strings in memory</li>
                            <li>✅ Build real text-based applications</li>
                        </ul>
                        <p style="font-size: 16px; line-height: 1.8; margin-top: 10px;">
                            <strong>Ready to start? Let's go!</strong> 🚀
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# SARAH'S GAME - INTRODUCTION SCENE
# Run this to see string basics in action!

print("=" * 70)
print("🎮 SARAH'S PYTHON QUEST - OPENING SCENE")
print("=" * 70)
print()

# Game title (string!)
game_title = "The Python Quest"
print("Game:", game_title)
print()

# Welcome message (string!)
welcome = "Welcome to The Python Quest!"
print(welcome)
print()

# Story text (multi-line string!)
story = """You find yourself in a dark forest.
The trees tower above you.
A mysterious wizard appears!"""
print(story)
print()

# Character dialogue (string with quotes!)
wizard_greeting = 'Wizard: "Greetings, brave adventurer!"'
print(wizard_greeting)
print()

# Get player name (string input!)
player_name = "Sarah"  # Change this to YOUR name!
print("Player name entered:", player_name)
print()

# Personalized message (string concatenation!)
personalized_greeting = "Welcome, " + player_name.upper() + "!"
print(personalized_greeting)
print()

# Game options (formatted strings!)
print("You have 3 paths ahead:")
print("[1] Go NORTH to the Castle")
print("[2] Go EAST to the Village")
print("[3] Go SOUTH to the Lake")
print()

print("=" * 70)
print("🎯 Every piece of text above is a STRING!")
print("Let's learn how to master them! 🚀")
print("=" * 70)`,
                explanation: `🎮 <strong>Welcome to Sarah's Game!</strong><br><br>

<strong>What You Just Saw:</strong><br>
• Every message is a <strong>string</strong> (text in quotes)<br>
• Strings can be combined with <code>+</code><br>
• Strings can be UPPERCASE with <code>.upper()</code><br>
• Multi-line strings use <code>"""..."""</code><br>
• Strings make games interactive!<br><br>

<strong>Next:</strong> Let's learn what strings really are! 📚`
            }
        },

        {
            id: "string-fundamentals",
            title: "🔤 What ARE Strings? - Deep Dive",
            content: `
                <h3>🎯 Understanding Strings: The Foundation</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    A <strong>string</strong> is a sequence of characters - letters, numbers, symbols, spaces - 
                    anything you can type! In Python, strings are <strong>text data</strong>.
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🧵</div>
                        <h4 class="beginner-tip-title">Think: Beads on a String Necklace!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        Imagine a necklace made of letter beads spelling "PYTHON":
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>🔵 Each bead is a <strong>character</strong></li>
                        <li>🧵 The string holds them <strong>in order</strong></li>
                        <li>📍 Each bead has a <strong>position</strong> (0, 1, 2...)</li>
                        <li>🔒 Once made, you <strong>can't change</strong> individual beads (immutable!)</li>
                        <li>✂️ But you can <strong>copy parts</strong> to make new necklaces!</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 10px;">
                        <strong>That's exactly how Python strings work!</strong> 🎯
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🔍 String Anatomy - Complete Breakdown</h4>
                    <svg viewBox="0 0 900 700" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="700" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            String Structure: "PYTHON" Explained
                        </text>
                        
                        <!-- Opening Quote -->
                        <rect x="80" y="70" width="60" height="80" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="8"/>
                        <text x="110" y="120" text-anchor="middle" fill="#f59e0b" font-size="42" font-weight="bold">"</text>
                        <text x="110" y="165" text-anchor="middle" fill="#f59e0b" font-size="12">Opening</text>
                        
                        <!-- P -->
                        <rect x="160" y="70" width="80" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="200" y="120" text-anchor="middle" fill="#e2e8f0" font-size="48" font-weight="bold">P</text>
                        <text x="200" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[0]</text>
                        <text x="200" y="180" text-anchor="middle" fill="#ec4899" font-size="12">[-6]</text>
                        
                        <!-- Y -->
                        <rect x="260" y="70" width="80" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="300" y="120" text-anchor="middle" fill="#e2e8f0" font-size="48" font-weight="bold">Y</text>
                        <text x="300" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[1]</text>
                        <text x="300" y="180" text-anchor="middle" fill="#ec4899" font-size="12">[-5]</text>
                        
                        <!-- T -->
                        <rect x="360" y="70" width="80" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="400" y="120" text-anchor="middle" fill="#e2e8f0" font-size="48" font-weight="bold">T</text>
                        <text x="400" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[2]</text>
                        <text x="400" y="180" text-anchor="middle" fill="#ec4899" font-size="12">[-4]</text>
                        
                        <!-- H -->
                        <rect x="460" y="70" width="80" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="500" y="120" text-anchor="middle" fill="#e2e8f0" font-size="48" font-weight="bold">H</text>
                        <text x="500" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[3]</text>
                        <text x="500" y="180" text-anchor="middle" fill="#ec4899" font-size="12">[-3]</text>
                        
                        <!-- O -->
                        <rect x="560" y="70" width="80" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="600" y="120" text-anchor="middle" fill="#e2e8f0" font-size="48" font-weight="bold">O</text>
                        <text x="600" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[4]</text>
                        <text x="600" y="180" text-anchor="middle" fill="#ec4899" font-size="12">[-2]</text>
                        
                        <!-- N -->
                        <rect x="660" y="70" width="80" height="80" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="700" y="120" text-anchor="middle" fill="#e2e8f0" font-size="48" font-weight="bold">N</text>
                        <text x="700" y="165" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">[5]</text>
                        <text x="700" y="180" text-anchor="middle" fill="#ec4899" font-size="12">[-1]</text>
                        
                        <!-- Closing Quote -->
                        <rect x="760" y="70" width="60" height="80" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="8"/>
                        <text x="790" y="120" text-anchor="middle" fill="#f59e0b" font-size="42" font-weight="bold">"</text>
                        <text x="790" y="165" text-anchor="middle" fill="#f59e0b" font-size="12">Closing</text>
                        
                        <!-- Info Box -->
                        <rect x="50" y="190" width="800" height="480" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        
                        <text x="450" y="230" text-anchor="middle" fill="#10b981" font-size="22" font-weight="bold">
                            📚 String Properties Explained
                        </text>
                        
                        <!-- Property 1 -->
                        <rect x="80" y="250" width="740" height="70" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="8"/>
                        <text x="100" y="280" fill="#10b981" font-size="18" font-weight="bold">
                            1️⃣ INDEXED - Each character has a position
                        </text>
                        <text x="120" y="305" fill="#e2e8f0" font-size="14">
                            • Positive index: 0, 1, 2, 3, 4, 5 (left to right)
                        </text>
                        
                        <!-- Property 2 -->
                        <rect x="80" y="335" width="740" height="70" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="100" y="365" fill="#3b82f6" font-size="18" font-weight="bold">
                            2️⃣ ORDERED - Characters stay in the same sequence
                        </text>
                        <text x="120" y="390" fill="#e2e8f0" font-size="14">
                            • "PYTHON" ≠ "NOHTYP" - order matters!
                        </text>
                        
                        <!-- Property 3 -->
                        <rect x="80" y="420" width="740" height="70" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="100" y="450" fill="#f59e0b" font-size="18" font-weight="bold">
                            3️⃣ IMMUTABLE - Cannot change characters after creation
                        </text>
                        <text x="120" y="475" fill="#e2e8f0" font-size="14">
                            • Can't do: text[0] = "J" ❌ (will cause error!)
                        </text>
                        
                        <!-- Property 4 -->
                        <rect x="80" y="505" width="740" height="70" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="100" y="535" fill="#ec4899" font-size="18" font-weight="bold">
                            4️⃣ SLICEABLE - Can extract parts to create new strings
                        </text>
                        <text x="120" y="560" fill="#e2e8f0" font-size="14">
                            • Can do: text[0:3] → "PYT" ✅ (creates new string!)
                        </text>
                        
                        <!-- Bottom Note -->
                        <rect x="80" y="590" width="740" height="60" fill="#0f172a" stroke="#818cf8" stroke-width="2" rx="8"/>
                        <text x="450" y="620" text-anchor="middle" fill="#10b981" font-size="16" font-weight="bold">
                            💡 Key Insight: Strings are SEQUENCES of characters!
                        </text>
                        <text x="450" y="640" text-anchor="middle" fill="#cbd5e1" font-size="13">
                            You can access any character by its position, but you can't modify them!
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        🎯 Three Ways to Create Strings
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Single Quotes ' '</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Single quotes - simple strings
message = 'Hello World'
name = 'Sarah'
game_title = 'Python Quest'

# Use when: No apostrophes inside
greeting = 'Welcome player'  # ✅ Works!

# Problem: Can't use apostrophes easily
# error = 'It's working'  # ❌ Error! Quote conflict</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                <strong>When to use:</strong> Simple strings without apostrophes
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Double Quotes " " (RECOMMENDED!)</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Double quotes - most versatile!
message = "Hello World"
name = "Sarah"

# ADVANTAGE: Can include apostrophes!
dialogue = "It's a beautiful day!"  # ✅ Works perfectly!
wizard = "The wizard says 'Hello!'"  # ✅ Can use single quotes inside!

# Can include quotes inside
quote = "She said 'Python is awesome!'"

# BEST PRACTICE: Use double quotes by default!</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                <strong>When to use:</strong> DEFAULT choice! Most flexible!
                            </p>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Triple Quotes """ """ or ''' '''</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Triple quotes - for multiple lines!
story = """Once upon a time,
there was a brave adventurer.
She learned Python to build games!"""

# Preserves formatting - newlines included!
game_intro = """
╔════════════════════╗
║  PYTHON QUEST      ║
║  Version 1.0       ║
╚════════════════════╝
"""

# Can use both types of quotes inside!
complex_text = """The wizard said "It's dangerous!" 
and ran away."""

print(story)  # Prints across multiple lines!</pre>
                            <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                                <strong>When to use:</strong> Multi-line text, formatted output, docstrings
                            </p>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">Common Beginner Mistakes!</h4>
                        <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px; font-size: 14px;">
# ❌ MISTAKE 1: Mixing quote types
message = "Hello'  # Error! Must match: " with " or ' with '

# ❌ MISTAKE 2: Unescaped quotes
text = "She said "Hi""  # Error! Quotes conflict

# ❌ MISTAKE 3: Forgetting quotes entirely
name = Sarah  # Error! Python thinks Sarah is a variable

# ✅ CORRECT SOLUTIONS:
message = "Hello"  # or 'Hello' - quotes match!
text = "She said 'Hi'"  # Different quote types
text2 = "She said \"Hi\""  # Or escape with \
name = "Sarah"  # Always use quotes for text!</pre>
                        <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                            <strong>Remember:</strong> Text ALWAYS needs quotes! Quotes must match!
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# STRING FUNDAMENTALS - COMPLETE DEMO!

print("=" * 80)
print("🔤 STRING CREATION - ALL METHODS")
print("=" * 80)
print()

# Method 1: Single quotes
print("METHOD 1: Single Quotes ' '")
player1 = 'Sarah'
action1 = 'moves north'
print("Player:", player1)
print("Action:", action1)
print()

# Method 2: Double quotes (BEST!)
print("METHOD 2: Double Quotes \" \" (RECOMMENDED!)")
player2 = "Sarah"
dialogue = "The wizard says 'Welcome!'"  # Can include single quotes!
greeting = "It's a great day!"  # Can include apostrophes!
print("Player:", player2)
print("Dialogue:", dialogue)
print("Greeting:", greeting)
print()

# Method 3: Triple quotes (multi-line)
print("METHOD 3: Triple Quotes \"\"\" \"\"\" (Multi-line)")
story = """Chapter 1: The Beginning

Sarah entered the dark forest.
The trees whispered ancient secrets.
Her adventure was just beginning..."""

print(story)
print()

# Accessing characters (indexing)
print("INDEXING - Accessing Characters:")
word = "PYTHON"
print("Word:", word)
print("First character [0]:", word[0])  # P
print("Second character [1]:", word[1])  # Y
print("Last character [-1]:", word[-1])  # N
print("Second-to-last [-2]:", word[-2])  # O
print()

# String length
print("STRING LENGTH:")
print("Length of 'PYTHON':", len(word))
print("Length of player name:", len(player2))
print()

# String immutability demonstration
print("IMMUTABILITY - Strings Can't Be Changed:")
text = "Hello"
print("Original:", text)
# text[0] = "J"  # This would cause an error!
# Instead, create a new string:
new_text = "J" + text[1:]
print("New string:", new_text)
print("Original unchanged:", text)
print()

print("=" * 80)
print("🎯 Strings are IMMUTABLE sequences of characters!")
print("=" * 80)`,
                explanation: `🔤 <strong>String Fundamentals Mastered!</strong><br><br>

<strong>Key Concepts Learned:</strong><br>
• Strings are sequences of characters in quotes<br>
• Three creation methods: ' ', " ", """ """<br>
• Use <strong>double quotes</strong> by default!<br>
• Characters are indexed starting at 0<br>
• Negative indexing counts from the end<br>
• Strings are <strong>IMMUTABLE</strong> - can't change!<br><br>

<strong>Sarah's Tip:</strong><br>
"I always use double quotes for my game text - they're most flexible!" 🎮`
            }
        },

        {
            id: "string-memory-management",
            title: "💾 String Memory Management - Deep Dive",
            content: `
                <h3>🧠 How Python Stores Strings in Memory</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Understanding how Python manages string memory helps you write more efficient code!
                    Let's explore this with detailed visualizations.
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🏠</div>
                        <h4 class="beginner-tip-title">Think: Library Bookshelf Analogy!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        Imagine a library where:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>📚 Each <strong>string</strong> is a book</li>
                        <li>📍 Each book has a <strong>location</strong> (memory address)</li>
                        <li>🔖 You use <strong>bookmarks</strong> (variables) to remember locations</li>
                        <li>♻️ When no bookmarks point to a book, it's <strong>removed</strong> (garbage collected)</li>
                        <li>🔒 Books can't be edited (immutable), but you can make <strong>new copies</strong></li>
                        <li>💡 Python is <strong>smart</strong> - if two bookmarks want the same book, it reuses it!</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 10px;">
                        <strong>That's exactly how Python manages string memory!</strong> 🎯
                    </p>
                </div>

                <div class="visual-container">
                    <h4>🎬 String Memory Allocation - Animated Visualization</h4>
                    <svg viewBox="0 0 900 900" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="900" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            String Memory Management in Python
                        </text>
                        
                        <!-- Step 1: Creating first string -->
                        <rect x="50" y="60" width="800" height="170" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="450" y="90" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            STEP 1: Creating name = "Sarah"
                        </text>
                        
                        <!-- Code -->
                        <rect x="80" y="105" width="250" height="100" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="100" y="130" fill="#10b981" font-size="14" font-family="monospace">name = "Sarah"</text>
                        <text x="100" y="155" fill="#cbd5e1" font-size="12">Variable 'name' created</text>
                        <text x="100" y="175" fill="#cbd5e1" font-size="12">Points to string object</text>
                        
                        <!-- Memory -->
                        <rect x="380" y="105" width="440" height="100" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="600" y="130" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">MEMORY</text>
                        <rect x="400" y="140" width="380" height="50" fill="#1a1a2e" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="420" y="165" fill="#10b981" font-size="12">Address: 0x1A2B3C</text>
                        <text x="420" y="180" fill="#e2e8f0" font-size="16" font-family="monospace">"Sarah"</text>
                        <text x="700" y="165" fill="#3b82f6" font-size="11">5 characters</text>
                        <text x="700" y="180" fill="#3b82f6" font-size="11">References: 1</text>
                        
                        <!-- Arrow -->
                        <path d="M 330 155 L 380 155" stroke="#10b981" stroke-width="3" marker-end="url(#arrowgreen)"/>
                        
                        <!-- Step 2: Creating identical string -->
                        <rect x="50" y="250" width="800" height="170" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="450" y="280" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">
                            STEP 2: Creating player = "Sarah" (SAME VALUE!)
                        </text>
                        
                        <!-- Code -->
                        <rect x="80" y="295" width="250" height="100" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="8"/>
                        <text x="100" y="320" fill="#3b82f6" font-size="14" font-family="monospace">player = "Sarah"</text>
                        <text x="100" y="345" fill="#cbd5e1" font-size="12">Variable 'player' created</text>
                        <text x="100" y="365" fill="#10b981" font-size="12" font-weight="bold">Points to SAME object!</text>
                        <text x="100" y="380" fill="#10b981" font-size="11">(String interning!)</text>
                        
                        <!-- Memory (reused!) -->
                        <rect x="380" y="295" width="440" height="100" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="600" y="320" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">MEMORY (Reused!)</text>
                        <rect x="400" y="330" width="380" height="50" fill="#1a1a2e" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="420" y="355" fill="#10b981" font-size="12">Address: 0x1A2B3C (Same!)</text>
                        <text x="420" y="370" fill="#e2e8f0" font-size="16" font-family="monospace">"Sarah"</text>
                        <text x="700" y="355" fill="#3b82f6" font-size="11">5 characters</text>
                        <text x="700" y="370" fill="#10b981" font-size="11" font-weight="bold">References: 2 ↑</text>
                        
                        <!-- Arrows from both variables -->
                        <path d="M 330 345 L 380 355" stroke="#3b82f6" stroke-width="3" marker-end="url(#arrowblue)"/>
                        
                        <!-- Step 3: Modifying creates NEW string -->
                        <rect x="50" y="440" width="800" height="190" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="12"/>
                        <text x="450" y="470" text-anchor="middle" fill="#ec4899" font-size="20" font-weight="bold">
                            STEP 3: name = "Alice" (DIFFERENT VALUE = NEW OBJECT!)
                        </text>
                        
                        <!-- Code -->
                        <rect x="80" y="485" width="250" height="120" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="8"/>
                        <text x="100" y="510" fill="#ec4899" font-size="14" font-family="monospace">name = "Alice"</text>
                        <text x="100" y="535" fill="#cbd5e1" font-size="12">'name' now points to</text>
                        <text x="100" y="555" fill="#cbd5e1" font-size="12">NEW memory location</text>
                        <text x="100" y="575" fill="#f59e0b" font-size="12" font-weight="bold">'player' still → "Sarah"</text>
                        <text x="100" y="590" fill="#cbd5e1" font-size="11">(unchanged!)</text>
                        
                        <!-- Memory (two objects now!) -->
                        <rect x="380" y="485" width="440" height="120" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="600" y="510" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">MEMORY (2 Objects!)</text>
                        
                        <!-- Sarah object -->
                        <rect x="400" y="520" width="180" height="40" fill="#1a1a2e" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="410" y="540" fill="#3b82f6" font-size="11">0x1A2B3C</text>
                        <text x="410" y="555" fill="#e2e8f0" font-size="14" font-family="monospace">"Sarah"</text>
                        <text x="550" y="545" fill="#3b82f6" font-size="10">Refs: 1</text>
                        
                        <!-- Alice object (NEW!) -->
                        <rect x="600" y="520" width="180" height="40" fill="#1a1a2e" stroke="#ec4899" stroke-width="2" rx="6"/>
                        <text x="610" y="540" fill="#ec4899" font-size="11">0x4D5E6F (NEW!)</text>
                        <text x="610" y="555" fill="#e2e8f0" font-size="14" font-family="monospace">"Alice"</text>
                        <text x="750" y="545" fill="#ec4899" font-size="10">Refs: 1</text>
                        
                        <!-- Arrows -->
                        <path d="M 330 545 L 400 540" stroke="#ec4899" stroke-width="3" marker-end="url(#arrowpink)"/>
                        
                        <!-- Step 4: Garbage Collection -->
                        <rect x="50" y="650" width="800" height="220" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="12"/>
                        <text x="450" y="680" text-anchor="middle" fill="#8b5cf6" font-size="20" font-weight="bold">
                            STEP 4: player = None → Garbage Collection!
                        </text>
                        
                        <!-- Code -->
                        <rect x="80" y="695" width="250" height="150" fill="#0f172a" stroke="#8b5cf6" stroke-width="2" rx="8"/>
                        <text x="100" y="720" fill="#8b5cf6" font-size="14" font-family="monospace">player = None</text>
                        <text x="100" y="745" fill="#cbd5e1" font-size="12">'player' no longer</text>
                        <text x="100" y="765" fill="#cbd5e1" font-size="12">references "Sarah"</text>
                        <text x="100" y="790" fill="#ef4444" font-size="12" font-weight="bold">"Sarah" has 0 refs!</text>
                        <text x="100" y="810" fill="#ef4444" font-size="12" font-weight="bold">→ Garbage collected!</text>
                        <text x="100" y="830" fill="#10b981" font-size="11">(Memory freed!)</text>
                        
                        <!-- Memory (Sarah removed!) -->
                        <rect x="380" y="695" width="440" height="150" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="8"/>
                        <text x="600" y="720" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">MEMORY</text>
                        
                        <!-- Sarah DELETED -->
                        <rect x="400" y="730" width="180" height="40" fill="#1a1a2e" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,5" rx="6" opacity="0.3"/>
                        <text x="490" y="755" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="bold">DELETED!</text>
                        
                        <!-- Alice remains -->
                        <rect x="600" y="730" width="180" height="40" fill="#1a1a2e" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="610" y="750" fill="#10b981" font-size="11">0x4D5E6F</text>
                        <text x="610" y="765" fill="#e2e8f0" font-size="14" font-family="monospace">"Alice"</text>
                        <text x="750" y="755" fill="#10b981" font-size="10">Refs: 1</text>
                        
                        <!-- Note -->
                        <text x="600" y="800" text-anchor="middle" fill="#10b981" font-size="13">
                            Garbage collector automatically frees
                        </text>
                        <text x="600" y="820" text-anchor="middle" fill="#10b981" font-size="13">
                            memory when reference count reaches 0!
                        </text>
                        
                        <!-- Arrow markers -->
                        <defs>
                            <marker id="arrowgreen" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                                <polygon points="0 0, 10 5, 0 10" fill="#10b981"/>
                            </marker>
                            <marker id="arrowblue" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                                <polygon points="0 0, 10 5, 0 10" fill="#3b82f6"/>
                            </marker>
                            <marker id="arrowpink" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                                <polygon points="0 0, 10 5, 0 10" fill="#ec4899"/>
                            </marker>
                        </defs>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>🔍 String Interning - Python's Optimization</h4>
                    <svg viewBox="0 0 900 500" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="500" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            String Interning Explained
                        </text>
                        
                        <!-- What is Interning -->
                        <rect x="50" y="70" width="380" height="180" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="12"/>
                        <text x="240" y="105" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            📚 What is String Interning?
                        </text>
                        <text x="70" y="140" fill="#e2e8f0" font-size="15">
                            Python automatically reuses
                        </text>
                        <text x="70" y="165" fill="#e2e8f0" font-size="15">
                            identical string objects to
                        </text>
                        <text x="70" y="190" fill="#e2e8f0" font-size="15">
                            save memory!
                        </text>
                        <text x="70" y="220" fill="#10b981" font-size="14" font-weight="bold">
                            ✅ Same value = Same object
                        </text>
                        <text x="70" y="240" fill="#cbd5e1" font-size="12" style="font-style: italic;">
                            (For small strings &amp; identifiers)
                        </text>
                        
                        <!-- Example -->
                        <rect x="470" y="70" width="380" height="180" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="12"/>
                        <text x="660" y="105" text-anchor="middle" fill="#3b82f6" font-size="20" font-weight="bold">
                            💡 Example
                        </text>
                        <rect x="490" y="120" width="340" height="110" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="510" y="145" fill="#10b981" font-size="14" font-family="monospace">a = "hello"</text>
                        <text x="510" y="170" fill="#10b981" font-size="14" font-family="monospace">b = "hello"</text>
                        <text x="510" y="200" fill="#cbd5e1" font-size="13">Both point to SAME object!</text>
                        <text x="510" y="220" fill="#f59e0b" font-size="12">id(a) == id(b) → True</text>
                        
                        <!-- Why Interning -->
                        <rect x="50" y="270" width="800" height="210" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="12"/>
                        <text x="450" y="305" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="bold">
                            🎯 Why Does Python Do This?
                        </text>
                        
                        <text x="80" y="345" fill="#e2e8f0" font-size="16">
                            1️⃣ <tspan fill="#10b981" font-weight="bold">Memory Efficiency</tspan> - Save RAM by reusing identical strings
                        </text>
                        <text x="100" y="370" fill="#cbd5e1" font-size="13">
                            Instead of 1000 copies of "yes", store just ONE!
                        </text>
                        
                        <text x="80" y="405" fill="#e2e8f0" font-size="16">
                            2️⃣ <tspan fill="#3b82f6" font-weight="bold">Speed Comparison</tspan> - Faster to compare memory addresses
                        </text>
                        <text x="100" y="430" fill="#cbd5e1" font-size="13">
                            id(a) == id(b) is faster than comparing each character!
                        </text>
                        
                        <text x="450" y="465" text-anchor="middle" fill="#f59e0b" font-size="14" font-style="italic;">
                            Python is smart about memory management! 🧠
                        </text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">🔬</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">String Immutability - Why Strings Can't Change</h4>
                        <p style="font-size: 16px; line-height: 1.8;">
                            When you "modify" a string, Python actually creates a <strong>new string</strong>:
                        </p>
                        <pre style="background: #000; color: #0f0; padding: 15px; border-radius: 8px; margin: 10px 0; font-size: 14px;">
# This looks like modification...
name = "Sarah"
name = name.upper()  # "SARAH"

# But what REALLY happens:
# 1. Python creates NEW string "SARAH" in memory
# 2. Variable 'name' points to the NEW object
# 3. Old "Sarah" is garbage collected (if no refs)</pre>
                        <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                            <strong>Why immutable?</strong>
                        </p>
                        <ul style="font-size: 14px; line-height: 1.7; margin-left: 20px;">
                            <li>✅ Safe to use as dictionary keys</li>
                            <li>✅ Can be shared between variables safely</li>
                            <li>✅ Enables string interning optimization</li>
                            <li>✅ Thread-safe (multiple parts of program can use same string)</li>
                        </ul>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4 style="font-size: 19px;">Memory Trap: String Concatenation in Loops!</h4>
                        <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px; font-size: 14px;">
# ❌ BAD: Creates many intermediate strings!
result = ""
for i in range(1000):
    result = result + "a"  # Creates new string EACH time!
# Creates 1000 string objects! Slow! 🐌

# ✅ GOOD: Use list and join (much faster!)
parts = []
for i in range(1000):
    parts.append("a")
result = "".join(parts)  # Only ONE string creation!
# Much more efficient! ⚡</pre>
                        <p style="font-size: 15px; line-height: 1.7; margin-top: 10px;">
                            <strong>Rule:</strong> Never concatenate strings in loops! Use list + join!
                        </p>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# STRING MEMORY MANAGEMENT - INTERACTIVE DEMO!

print("=" * 80)
print("💾 STRING MEMORY MANAGEMENT DEMONSTRATION")
print("=" * 80)
print()

# Demonstration 1: String Interning
print("🔍 DEMONSTRATION 1: String Interning")
print("-" * 80)
a = "hello"
b = "hello"
c = "hel" + "lo"  # Computed at compile time

print("a = 'hello'")
print("b = 'hello'")
print("c = 'hel' + 'lo'")
print()
print("Memory addresses:")
print("id(a):", id(a))
print("id(b):", id(b))
print("id(c):", id(c))
print()
print("Are they the SAME object?")
print("a is b:", a is b)  # True - same object!
print("a is c:", a is c)  # True - optimized!
print()
print("💡 Python reuses the SAME string object for identical values!")
print()

# Demonstration 2: Immutability
print("🔒 DEMONSTRATION 2: String Immutability")
print("-" * 80)
original = "Python"
print("Original string:", original)
print("Original id:", id(original))
print()

# "Modifying" creates new string
modified = original.upper()
print("After .upper():")
print("Modified string:", modified)
print("Modified id:", id(modified))
print()
print("Original string:", original, "(UNCHANGED!)")
print("Original id:", id(original), "(SAME!)")
print()
print("🎯 Strings are IMMUTABLE - operations create NEW strings!")
print()

# Demonstration 3: Reference Counting
print("♻️ DEMONSTRATION 3: Reference Counting")
print("-" * 80)
import sys

name = "Sarah"
print("Created: name = 'Sarah'")
print("Reference count:", sys.getrefcount(name))
print()

player = name  # Another reference
print("Created: player = name")
print("Reference count:", sys.getrefcount(name))  # Increased!
print()

del player  # Remove reference
print("Deleted: player")
print("Reference count:", sys.getrefcount(name))  # Decreased!
print()
print("💡 When refs = 0, garbage collector frees memory!")
print()

# Demonstration 4: Efficient vs Inefficient
print("⚡ DEMONSTRATION 4: Efficient String Building")
print("-" * 80)
import time

# Inefficient way (don't do this!)
start = time.time()
result1 = ""
for i in range(100):
    result1 += "a"  # Creates new string each time!
time1 = time.time() - start

print("❌ Inefficient (concatenation in loop):")
print("Time:", round(time1 * 1000, 3), "ms")
print()

# Efficient way (do this!)
start = time.time()
parts = []
for i in range(100):
    parts.append("a")
result2 = "".join(parts)  # Single string creation!
time2 = time.time() - start

print("✅ Efficient (list + join):")
print("Time:", round(time2 * 1000, 3), "ms")
print()
print("Speed improvement:", round(time1/time2, 1), "x faster!")
print()

print("=" * 80)
print("🧠 Understanding memory = Writing better code!")
print("=" * 80)`,
                explanation: `💾 <strong>Memory Management Mastered!</strong><br><br>

<strong>Key Insights:</strong><br>
• Python <strong>interns</strong> identical strings (saves memory)<br>
• Strings are <strong>immutable</strong> - operations create new objects<br>
• <strong>Reference counting</strong> - garbage collection when refs = 0<br>
• Loop concatenation is <strong>slow</strong> - use list + join!<br><br>

<strong>Sarah's Memory Tip:</strong><br>
"I use join() for building long strings in my game - it's WAY faster!" ⚡`
            }
        },

        {
            id: "string-indexing-slicing",
            title: "✂️ String Indexing & Slicing - Master Access",
            content: `
                <h3>🎯 Accessing String Characters - Complete Guide</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Indexing lets you access individual characters, while slicing extracts substrings. 
                    These are Sarah's most-used features for processing player commands!
                </p>

                <div class="visual-container">
                    <h4>📍 String Indexing - Positive & Negative</h4>
                    <svg viewBox="0 0 900 550" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="550" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Understanding String Indexing
                        </text>
                        
                        <text x="450" y="65" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            String: "ADVENTURE" (9 characters)
                        </text>
                        
                        <!-- Positive Indexing -->
                        <text x="120" y="110" fill="#3b82f6" font-size="18" font-weight="bold">
                            Positive Indexing (0 to 8)
                        </text>
                        
                        <!-- Characters with positive indexes -->
                        <rect x="100" y="130" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="135" y="172" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">A</text>
                        <text x="135" y="215" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">[0]</text>
                        
                        <rect x="185" y="130" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="220" y="172" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">D</text>
                        <text x="220" y="215" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">[1]</text>
                        
                        <rect x="270" y="130" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="305" y="172" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">V</text>
                        <text x="305" y="215" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">[2]</text>
                        
                        <rect x="355" y="130" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="390" y="172" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">E</text>
                        <text x="390" y="215" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">[3]</text>
                        
                        <rect x="440" y="130" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="475" y="172" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">N</text>
                        <text x="475" y="215" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">[4]</text>
                        
                        <rect x="525" y="130" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="560" y="172" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">T</text>
                        <text x="560" y="215" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">[5]</text>
                        
                        <rect x="610" y="130" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="645" y="172" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">U</text>
                        <text x="645" y="215" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">[6]</text>
                        
                        <rect x="695" y="130" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="730" y="172" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">R</text>
                        <text x="730" y="215" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">[7]</text>
                        
                        <rect x="780" y="130" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="815" y="172" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">E</text>
                        <text x="815" y="215" text-anchor="middle" fill="#3b82f6" font-size="16" font-weight="bold">[8]</text>
                        
                        <!-- Negative Indexing -->
                        <text x="120" y="270" fill="#ec4899" font-size="18" font-weight="bold">
                            Negative Indexing (-9 to -1)
                        </text>
                        
                        <!-- Characters with negative indexes -->
                        <rect x="100" y="290" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="135" y="332" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">A</text>
                        <text x="135" y="375" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">[-9]</text>
                        
                        <rect x="185" y="290" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="220" y="332" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">D</text>
                        <text x="220" y="375" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">[-8]</text>
                        
                        <rect x="270" y="290" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="305" y="332" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">V</text>
                        <text x="305" y="375" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">[-7]</text>
                        
                        <rect x="355" y="290" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="390" y="332" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">E</text>
                        <text x="390" y="375" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">[-6]</text>
                        
                        <rect x="440" y="290" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="475" y="332" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">N</text>
                        <text x="475" y="375" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">[-5]</text>
                        
                        <rect x="525" y="290" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="560" y="332" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">T</text>
                        <text x="560" y="375" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">[-4]</text>
                        
                        <rect x="610" y="290" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="645" y="332" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">U</text>
                        <text x="645" y="375" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">[-3]</text>
                        
                        <rect x="695" y="290" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="730" y="332" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">R</text>
                        <text x="730" y="375" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">[-2]</text>
                        
                        <rect x="780" y="290" width="70" height="70" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="8"/>
                        <text x="815" y="332" text-anchor="middle" fill="#e2e8f0" font-size="36" font-weight="bold">E</text>
                        <text x="815" y="375" text-anchor="middle" fill="#ec4899" font-size="16" font-weight="bold">[-1]</text>
                        
                        <!-- Rules Box -->
                        <rect x="50" y="390" width="800" height="140" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="12"/>
                        <text x="450" y="425" text-anchor="middle" fill="#10b981" font-size="20" font-weight="bold">
                            📏 Indexing Rules
                        </text>
                        
                        <text x="80" y="460" fill="#e2e8f0" font-size="15">
                            • Positive indexes start at <tspan fill="#3b82f6" font-weight="bold">0</tspan> (first character)
                        </text>
                        <text x="80" y="485" fill="#e2e8f0" font-size="15">
                            • Negative indexes start at <tspan fill="#ec4899" font-weight="bold">-1</tspan> (last character)
                        </text>
                        <text x="80" y="510" fill="#e2e8f0" font-size="15">
                            • Out of range index → <tspan fill="#ef4444" font-weight="bold">IndexError!</tspan>
                        </text>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>✂️ String Slicing - Extract Substrings</h4>
                    <svg viewBox="0 0 900 800" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="800" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            String Slicing: string[start:stop:step]
                        </text>
                        
                        <!-- Example String -->
                        <text x="450" y="70" text-anchor="middle" fill="#e2e8f0" font-size="16">
                            String: "PYTHON" (indexes 0-5)
                        </text>
                        
                        <!-- Slice 1 -->
                        <rect x="50" y="100" width="800" height="120" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="130" fill="#10b981" font-size="18" font-weight="bold">
                            text[0:3] → "PYT"
                        </text>
                        <text x="80" y="155" fill="#e2e8f0" font-size="14">
                            Start: 0 (P), Stop: 3 (before H), Step: 1 (default)
                        </text>
                        <text x="80" y="180" fill="#cbd5e1" font-size="13">
                            Gets characters at indexes: 0, 1, 2
                        </text>
                        <text x="450" y="205" fill="#f59e0b" font-size="12" style="font-style: italic;">
                            ⚡ Stop index is EXCLUDED!
                        </text>
                        
                        <!-- Slice 2 -->
                        <rect x="50" y="235" width="800" height="120" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="265" fill="#3b82f6" font-size="18" font-weight="bold">
                            text[2:] → "THON"
                        </text>
                        <text x="80" y="290" fill="#e2e8f0" font-size="14">
                            Start: 2 (T), Stop: end (omitted), Step: 1
                        </text>
                        <text x="80" y="315" fill="#cbd5e1" font-size="13">
                            From index 2 to the end
                        </text>
                        <text x="450" y="340" fill="#f59e0b" font-size="12" style="font-style: italic;">
                            ⚡ Omit stop = go to end!
                        </text>
                        
                        <!-- Slice 3 -->
                        <rect x="50" y="370" width="800" height="120" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="400" fill="#f59e0b" font-size="18" font-weight="bold">
                            text[:4] → "PYTH"
                        </text>
                        <text x="80" y="425" fill="#e2e8f0" font-size="14">
                            Start: 0 (omitted), Stop: 4 (before O), Step: 1
                        </text>
                        <text x="80" y="450" fill="#cbd5e1" font-size="13">
                            From beginning to index 3
                        </text>
                        <text x="450" y="475" fill="#f59e0b" font-size="12" style="font-style: italic;">
                            ⚡ Omit start = start from beginning!
                        </text>
                        
                        <!-- Slice 4 -->
                        <rect x="50" y="505" width="800" height="120" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="80" y="535" fill="#ec4899" font-size="18" font-weight="bold">
                            text[::2] → "PTO"
                        </text>
                        <text x="80" y="560" fill="#e2e8f0" font-size="14">
                            Start: 0 (omitted), Stop: end (omitted), Step: 2
                        </text>
                        <text x="80" y="585" fill="#cbd5e1" font-size="13">
                            Every 2nd character: P(0), T(2), O(4)
                        </text>
                        <text x="450" y="610" fill="#f59e0b" font-size="12" style="font-style: italic;">
                            ⚡ Step = skip characters!
                        </text>
                        
                        <!-- Slice 5 (Reverse) -->
                        <rect x="50" y="640" width="800" height="120" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="80" y="670" fill="#8b5cf6" font-size="18" font-weight="bold">
                            text[::-1] → "NOHTYP" (REVERSE!)
                        </text>
                        <text x="80" y="695" fill="#e2e8f0" font-size="14">
                            Start: end, Stop: beginning, Step: -1
                        </text>
                        <text x="80" y="720" fill="#cbd5e1" font-size="13">
                            Negative step = go backwards!
                        </text>
                        <text x="450" y="745" fill="#f59e0b" font-size="12" style="font-style: italic;" font-weight="bold">
                            💡 Most common way to reverse a string!
                        </text>
                    </svg>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        🎯 Sarah's Slicing Patterns - Copy These!
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Get First N Characters</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
command = "GO NORTH TO CASTLE"

# Get first 3 characters
first_three = command[:3]  # "GO "

# Get first word (before space)
first_word = command[:command.index(" ")]  # "GO"

# Sarah's use case: Extract player action
action = command[:2]  # "GO"</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Get Last N Characters</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
filename = "game_save_001.txt"

# Get last 3 characters (file extension)
extension = filename[-3:]  # "txt"

# Get last 4 characters
last_four = filename[-4:]  # ".txt"

# Sarah's use case: Validate file type
if filename[-4:] == ".txt":
    print("Valid save file!")</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Get Middle Section</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
message = "Player:Sarah:Level:5"

# Extract just "Sarah" (positions 7-12)
player_name = message[7:12]  # "Sarah"

# Or use find() to be flexible
start = message.find(":") + 1
end = message.find(":", start)
name = message[start:end]  # "Sarah"

# Sarah's use case: Parse game data</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Reverse String</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
word = "PYTHON"

# Reverse the string
reversed_word = word[::-1]  # "NOHTYP"

# Sarah's use case: Secret codes in game
secret_code = "DRAGON"
encoded = secret_code[::-1]  # "NOGAR" (hidden message!)</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">5</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Every Nth Character</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
text = "ABCDEFGHIJ"

# Every 2nd character
every_second = text[::2]  # "ACEGI"

# Every 3rd character
every_third = text[::3]  # "ADGJ"

# Sarah's use case: Extract hidden message
hidden_message = "HxExLxLxO"
decoded = hidden_message[::2]  # "HELLO"</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">⚠️</div>
                    <div class="box-content">
                        <h4>Common Slicing Mistakes!</h4>
                        <pre style="background: #000; color: #f44; padding: 15px; border-radius: 8px; font-size: 14px;">
text = "PYTHON"

# ❌ MISTAKE 1: Forgetting stop is excluded
first_three = text[0:2]  # "PY" (not 3 chars!)
# ✅ CORRECT:
first_three = text[0:3]  # "PYT" (3 chars!)

# ❌ MISTAKE 2: Index out of range with indexing
char = text[10]  # IndexError!
# ✅ CORRECT: Slicing never errors!
chars = text[10:15]  # "" (empty string, no error)

# ❌ MISTAKE 3: Trying to modify with slice
text[0:3] = "ABC"  # TypeError! Strings immutable!
# ✅ CORRECT: Create new string
text = "ABC" + text[3:]  # "ABCHON"</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# INDEXING & SLICING - COMPLETE INTERACTIVE DEMO!

print("=" * 80)
print("✂️ STRING INDEXING & SLICING MASTERY")
print("=" * 80)
print()

# Sarah's game command parser
command = "GO NORTH TO CASTLE"
print("Sarah's Game Command:", command)
print()

# INDEXING EXAMPLES
print("📍 INDEXING - Access Single Characters:")
print("-" * 80)
print("First character [0]:", command[0])  # G
print("Second character [1]:", command[1])  # O
print("Last character [-1]:", command[-1])  # E
print("Second-to-last [-2]:", command[-2])  # L
print()

# BASIC SLICING
print("✂️ BASIC SLICING:")
print("-" * 80)
print("First 2 chars [0:2]:", command[0:2])  # "GO"
print("First 8 chars [0:8]:", command[0:8])  # "GO NORTH"
print("Chars 3-8 [3:8]:", command[3:8])  # "NORTH"
print()

# SLICING SHORTCUTS
print("⚡ SLICING SHORTCUTS:")
print("-" * 80)
print("From start [:9]:", command[:9])  # "GO NORTH "
print("To end [9:]:", command[9:])  # "TO CASTLE"
print("Entire string [:]:", command[:])  # Full copy
print()

# STEP SLICING
print("🎯 STEP SLICING:")
print("-" * 80)
print("Every 2nd char [::2]:", command[::2])  # "G OT OCS E"
print("Every 3rd char [::3]:", command[::3])  # "GOHOC"
print("Reverse [::-1]:", command[::-1])  # "ELTSAC OT HTRON OG"
print()

# REAL GAME SCENARIOS
print("🎮 SARAH'S REAL GAME USE CASES:")
print("-" * 80)

# Scenario 1: Extract action (first word)
action = command[:command.index(" ")]
print("1. Extract action:", action)  # "GO"

# Scenario 2: Extract direction
start = command.index(" ") + 1
end = command.index(" ", start)
direction = command[start:end]
print("2. Extract direction:", direction)  # "NORTH"

# Scenario 3: Extract destination (last word)
destination = command[command.rindex(" ")+1:]
print("3. Extract destination:", destination)  # "CASTLE"

# Scenario 4: Validate command format
if command[:2] == "GO":
    print("4. Valid command format! ✅")

# Scenario 5: Hidden message decoder
hidden = "HxExLxLxOx WxOxRxLxDx"
decoded = hidden[::2]  # Every 2nd char removes 'x'
print("5. Decoded message:", decoded)  # "HELLO WORLD"
print()

# CHARACTER FINDING
print("🔍 FINDING CHARACTERS:")
print("-" * 80)
word = "ADVENTURE"
print("Word:", word)
print("Find 'V':", word.index('V'))  # Index 2
print("Count 'E':", word.count('E'))  # Appears 2 times
print("Starts with 'ADV':", word.startswith('ADV'))  # True
print("Ends with 'URE':", word.endswith('URE'))  # True
print()

print("=" * 80)
print("🎉 Slicing is Sarah's SECRET WEAPON for text processing!")
print("=" * 80)`,
                explanation: `✂️ <strong>Indexing & Slicing Mastered!</strong><br><br>

<strong>What You Learned:</strong><br>
• <strong>Indexing</strong>: [0], [-1] - get single characters<br>
• <strong>Basic slice</strong>: [start:stop] - get substring<br>
• <strong>Shortcuts</strong>: [:n], [n:] - from start/to end<br>
• <strong>Step</strong>: [::2] - every nth character<br>
• <strong>Reverse</strong>: [::-1] - backwards!<br><br>

<strong>Sarah's Pro Tips:</strong><br>
"I use slicing ALL the time to parse player commands!" 🎮<br>
"Remember: stop index is EXCLUDED!" ⚠️`
            }
        },

      

        {
            id: "string-methods",
            title: "🛠️ String Methods - Your Toolbox",
            content: `
                <h3>🔧 Essential String Methods - Complete Reference</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    String methods are built-in functions that perform operations on strings. 
                    Sarah uses these constantly in her game!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">🧰</div>
                        <h4 class="beginner-tip-title">Sarah's String Method Toolkit!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        Think of string methods as tools in a toolbox:
                    </p>
                    <ul style="margin-left: 20px; font-size: 16px; line-height: 1.8; color: var(--text-primary);">
                        <li>🔨 <strong>.upper()</strong> - Make text LOUD (uppercase)</li>
                        <li>🔧 <strong>.lower()</strong> - Make text quiet (lowercase)</li>
                        <li>✂️ <strong>.split()</strong> - Cut text into pieces</li>
                        <li>🔗 <strong>.join()</strong> - Glue pieces together</li>
                        <li>🔍 <strong>.find()</strong> - Search for text</li>
                        <li>🎨 <strong>.replace()</strong> - Swap text</li>
                        <li>🧹 <strong>.strip()</strong> - Clean up spaces</li>
                        <li>✅ <strong>.startswith()</strong> - Check beginning</li>
                    </ul>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 10px;">
                        <strong>Each method = a special power for your strings!</strong> 🦸‍♀️
                    </p>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        📚 Complete String Methods Library
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Case Conversion Methods</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
text = "Hello World"

# .upper() - ALL UPPERCASE
print(text.upper())  # "HELLO WORLD"

# .lower() - all lowercase
print(text.lower())  # "hello world"

# .title() - Title Case Each Word
print(text.title())  # "Hello World"

# .capitalize() - First Letter Only
print(text.capitalize())  # "Hello world"

# .swapcase() - Swap Upper/Lower
print(text.swapcase())  # "hELLO wORLD"

# Sarah's use: Display player name in uppercase
player_name = "sarah"
display_name = player_name.upper()  # "SARAH"</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Searching & Finding Methods</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
text = "Python Programming"

# .find() - Find first occurrence (returns index or -1)
print(text.find("Pro"))  # 7 (index where "Pro" starts)
print(text.find("xyz"))  # -1 (not found)

# .index() - Like find() but raises error if not found
print(text.index("Pro"))  # 7
# text.index("xyz")  # ValueError!

# .rfind() - Find LAST occurrence
text2 = "hello hello"
print(text2.rfind("hello"))  # 6 (second "hello")

# .count() - Count occurrences
print(text2.count("hello"))  # 2

# Sarah's use: Check if command contains keyword
command = "GO NORTH"
if command.find("NORTH") != -1:
    print("Found direction!")</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Boolean Check Methods</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# .startswith() - Starts with substring?
text = "Hello World"
print(text.startswith("Hello"))  # True
print(text.startswith("World"))  # False

# .endswith() - Ends with substring?
print(text.endswith("World"))  # True

# .isalpha() - All letters?
print("Hello".isalpha())  # True
print("Hello123".isalpha())  # False

# .isdigit() - All digits?
print("12345".isdigit())  # True
print("123abc".isdigit())  # False

# .isalnum() - Letters or digits?
print("Hello123".isalnum())  # True
print("Hello 123".isalnum())  # False (space!)

# .isspace() - All whitespace?
print("   ".isspace())  # True

# Sarah's use: Validate player input
player_level = "25"
if player_level.isdigit():
    level = int(player_level)  # Safe to convert!</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Cleaning & Trimming Methods</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
text = "   Hello World   "

# .strip() - Remove spaces from BOTH ends
print(text.strip())  # "Hello World"

# .lstrip() - Remove spaces from LEFT only
print(text.lstrip())  # "Hello World   "

# .rstrip() - Remove spaces from RIGHT only
print(text.rstrip())  # "   Hello World"

# Can remove specific characters too!
text2 = "###Hello###"
print(text2.strip("#"))  # "Hello"

# Sarah's use: Clean user input
user_input = "  GO NORTH  "
clean_input = user_input.strip()  # "GO NORTH"</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">5</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Splitting & Joining Methods</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# .split() - Split string into list
text = "GO NORTH TO CASTLE"
words = text.split()  # ["GO", "NORTH", "TO", "CASTLE"]
print(words)

# Split by specific character
csv = "Alice,16,Level5"
data = csv.split(",")  # ["Alice", "16", "Level5"]
print(data)

# .join() - Join list into string
words = ["Hello", "World"]
result = " ".join(words)  # "Hello World"
print(result)

# Join with different separator
result = "-".join(words)  # "Hello-World"
print(result)

# Sarah's use: Parse commands
command = "USE SWORD ON DRAGON"
parts = command.split()  # ["USE", "SWORD", "ON", "DRAGON"]
action = parts[0]  # "USE"
item = parts[1]  # "SWORD"
target = parts[3]  # "DRAGON"</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">6</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Replacement Methods</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
text = "Hello World"

# .replace() - Replace substring
new_text = text.replace("World", "Python")
print(new_text)  # "Hello Python"

# Replace all occurrences
text2 = "hello hello hello"
new_text2 = text2.replace("hello", "hi")
print(new_text2)  # "hi hi hi"

# Limit replacements
text3 = "one one one"
new_text3 = text3.replace("one", "two", 2)  # Replace first 2
print(new_text3)  # "two two one"

# Sarah's use: Customize game messages
template = "Welcome, PLAYER! You are in LOCATION."
message = template.replace("PLAYER", "Sarah")
message = message.replace("LOCATION", "Dark Forest")
print(message)  # "Welcome, Sarah! You are in Dark Forest."</pre>
                        </div>
                    </div>
                </div>

                <div class="warning-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4>Remember: Methods Return NEW Strings!</h4>
                        <pre style="background: #000; color: #f59e0b; padding: 15px; border-radius: 8px; font-size: 14px;">
# Strings are IMMUTABLE - methods don't change original!
name = "sarah"
name.upper()  # ❌ This does NOTHING!
print(name)  # Still "sarah"

# ✅ CORRECT: Assign the result!
name = name.upper()  # Now name = "SARAH"

# Or use in expression:
print(name.lower())  # Prints "sarah" but name unchanged</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# STRING METHODS - COMPLETE DEMONSTRATION!

print("=" * 80)
print("🛠️ STRING METHODS - SARAH'S TOOLBOX")
print("=" * 80)
print()

# Sarah's player management system
player_name = "  sarah  "
player_command = "go north to castle"
player_score = "9876"

# CASE METHODS
print("📝 CASE CONVERSION:")
print("-" * 80)
print("Original name:", repr(player_name))
print(".upper():", player_name.upper())
print(".lower():", player_name.lower())
print(".title():", player_name.title())
print(".capitalize():", player_name.capitalize())
print()

# CLEANING METHODS
print("🧹 CLEANING:")
print("-" * 80)
clean_name = player_name.strip()
print("Stripped name:", repr(clean_name))
print("Length before strip:", len(player_name))
print("Length after strip:", len(clean_name))
print()

# SEARCHING METHODS
print("🔍 SEARCHING:")
print("-" * 80)
print("Command:", player_command)
print("Find 'north':", player_command.find("north"))
print("Find 'south':", player_command.find("south"))  # -1 not found
print("Count 'o':", player_command.count("o"))
print()

# BOOLEAN CHECKS
print("✅ BOOLEAN CHECKS:")
print("-" * 80)
print("Name is alpha:", clean_name.isalpha())
print("Score is digit:", player_score.isdigit())
print("Command starts with 'go':", player_command.startswith("go"))
print("Command ends with 'castle':", player_command.endswith("castle"))
print()

# SPLITTING
print("✂️ SPLITTING:")
print("-" * 80)
words = player_command.split()
print("Words:", words)
print("Action:", words[0])
print("Direction:", words[1])
print()

# REPLACING
print("🎨 REPLACING:")
print("-" * 80)
template = "Player NAME reached LOCATION!"
message = template.replace("NAME", clean_name.title())
message = message.replace("LOCATION", "The Dark Castle")
print(message)
print()

# GAME COMMAND PARSER - Real Use Case
print("🎮 REAL GAME SCENARIO - Command Parser:")
print("-" * 80)

def parse_command(cmd):
    """Sarah's command parser using string methods!"""
    # Clean the input
    cmd = cmd.strip().upper()
    
    # Split into words
    parts = cmd.split()
    
    # Validate
    if len(parts) == 0:
        return None
    
    # Extract components
    action = parts[0]
    target = parts[-1] if len(parts) > 1 else None
    
    return {"action": action, "target": target}

# Test it
commands = ["  go north  ", "USE SWORD", "look around"]
for cmd in commands:
    result = parse_command(cmd)
    print(f"Input: {repr(cmd)}")
    print(f"Parsed: {result}")
    print()

print("=" * 80)
print("🎉 Methods are your STRING SUPERPOWERS!")
print("=" * 80)`,
                explanation: `🛠️ <strong>String Methods Mastered!</strong><br><br>

<strong>Essential Methods:</strong><br>
• <strong>Case</strong>: .upper(), .lower(), .title()<br>
• <strong>Clean</strong>: .strip(), .lstrip(), .rstrip()<br>
• <strong>Search</strong>: .find(), .index(), .count()<br>
• <strong>Check</strong>: .startswith(), .isdigit(), .isalpha()<br>
• <strong>Split</strong>: .split(), .join()<br>
• <strong>Replace</strong>: .replace()<br><br>

<strong>Sarah's Pro Tip:</strong><br>
"I use .strip() and .split() in EVERY command parser!" 🎮`
            }
        },

        {
            id: "string-methods-visual-complete",
            title: "🎨 ALL String Methods - Visual Guide",
            content: `
                <h3>📊 Complete String Methods Encyclopedia</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    Visual reference for EVERY string method with examples!
                </p>

                <div class="visual-container">
                    <h4>🔤 CASE CONVERSION METHODS - Complete Visual</h4>
                    <svg viewBox="0 0 900 700" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="700" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Case Conversion Methods - All 5 Methods
                        </text>
                        
                        <!-- Original Text -->
                        <rect x="50" y="60" width="800" height="60" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="10"/>
                        <text x="80" y="95" fill="#e2e8f0" font-size="18" font-weight="bold">
                            Original: text = "Hello World from Python"
                        </text>
                        
                        <!-- .upper() -->
                        <rect x="50" y="140" width="800" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="170" fill="#10b981" font-size="20" font-weight="bold">
                            1️⃣ text.upper() - ALL UPPERCASE
                        </text>
                        <rect x="80" y="180" width="740" height="40" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="100" y="207" fill="#10b981" font-size="16" font-family="monospace">
                            "HELLO WORLD FROM PYTHON"
                        </text>
                        <text x="80" y="230" fill="#cbd5e1" font-size="13">
                            Use case: Display headings, player names in games
                        </text>
                        
                        <!-- .lower() -->
                        <rect x="50" y="260" width="800" height="100" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="290" fill="#3b82f6" font-size="20" font-weight="bold">
                            2️⃣ text.lower() - all lowercase
                        </text>
                        <rect x="80" y="300" width="740" height="40" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="100" y="327" fill="#3b82f6" font-size="16" font-family="monospace">
                            "hello world from python"
                        </text>
                        <text x="80" y="350" fill="#cbd5e1" font-size="13">
                            Use case: Normalize input for comparisons, emails
                        </text>
                        
                        <!-- .title() -->
                        <rect x="50" y="380" width="800" height="100" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="410" fill="#f59e0b" font-size="20" font-weight="bold">
                            3️⃣ text.title() - Title Case Each Word
                        </text>
                        <rect x="80" y="420" width="740" height="40" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="100" y="447" fill="#f59e0b" font-size="16" font-family="monospace">
                            "Hello World From Python"
                        </text>
                        <text x="80" y="470" fill="#cbd5e1" font-size="13">
                            Use case: Book titles, proper names, headings
                        </text>
                        
                        <!-- .capitalize() -->
                        <rect x="50" y="500" width="800" height="100" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="80" y="530" fill="#ec4899" font-size="20" font-weight="bold">
                            4️⃣ text.capitalize() - First Letter Only
                        </text>
                        <rect x="80" y="540" width="740" height="40" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="6"/>
                        <text x="100" y="567" fill="#ec4899" font-size="16" font-family="monospace">
                            "Hello world from python"
                        </text>
                        <text x="80" y="590" fill="#cbd5e1" font-size="13">
                            Use case: Sentence start, capitalize first word
                        </text>
                        
                        <!-- .swapcase() -->
                        <rect x="50" y="620" width="800" height="60" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="80" y="650" fill="#8b5cf6" font-size="20" font-weight="bold">
                            5️⃣ text.swapcase() → "hELLO wORLD FROM pYTHON"
                        </text>
                        <text x="80" y="670" fill="#cbd5e1" font-size="13">
                            Use case: Text effects, encoding
                        </text>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>🔍 SEARCH & FIND METHODS - Complete Visual</h4>
                    <svg viewBox="0 0 900 800" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="800" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Search & Find Methods - All 4 Core Methods
                        </text>
                        
                        <!-- Sample Text -->
                        <rect x="50" y="60" width="800" height="60" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="10"/>
                        <text x="450" y="95" text-anchor="middle" fill="#e2e8f0" font-size="18" font-weight="bold">
                            text = "Python is awesome! Python is great!"
                        </text>
                        
                        <!-- .find() -->
                        <rect x="50" y="140" width="800" height="140" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="170" fill="#10b981" font-size="20" font-weight="bold">
                            1️⃣ text.find(substring) - Find FIRST occurrence
                        </text>
                        <rect x="80" y="185" width="740" height="75" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="100" y="210" fill="#10b981" font-size="14" font-family="monospace">
                            text.find("Python")  → 0  (first position)
                        </text>
                        <text x="100" y="235" fill="#10b981" font-size="14" font-family="monospace">
                            text.find("awesome") → 10 (found at index 10)
                        </text>
                        <text x="100" y="250" fill="#ef4444" font-size="14" font-family="monospace">
                            text.find("Java")    → -1 (NOT FOUND!)
                        </text>
                        <text x="80" y="275" fill="#cbd5e1" font-size="12">
                            ✅ Returns -1 if not found (no error!) | ⚡ Safe for checking existence
                        </text>
                        
                        <!-- .index() -->
                        <rect x="50" y="300" width="800" height="140" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="330" fill="#3b82f6" font-size="20" font-weight="bold">
                            2️⃣ text.index(substring) - Like find() but raises error
                        </text>
                        <rect x="80" y="345" width="740" height="75" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="100" y="370" fill="#3b82f6" font-size="14" font-family="monospace">
                            text.index("Python")  → 0  (first position)
                        </text>
                        <text x="100" y="395" fill="#3b82f6" font-size="14" font-family="monospace">
                            text.index("awesome") → 10 (found!)
                        </text>
                        <text x="100" y="410" fill="#ef4444" font-size="14" font-family="monospace">
                            text.index("Java")    → ValueError! ❌
                        </text>
                        <text x="80" y="435" fill="#cbd5e1" font-size="12">
                            ⚠️ Raises ValueError if not found | Use when MUST exist
                        </text>
                        
                        <!-- .rfind() -->
                        <rect x="50" y="460" width="800" height="140" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="490" fill="#f59e0b" font-size="20" font-weight="bold">
                            3️⃣ text.rfind(substring) - Find LAST occurrence (reverse)
                        </text>
                        <rect x="80" y="505" width="740" height="75" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="100" y="530" fill="#f59e0b" font-size="14" font-family="monospace">
                            text.rfind("Python") → 25 (SECOND Python!)
                        </text>
                        <text x="100" y="555" fill="#f59e0b" font-size="14" font-family="monospace">
                            text.find("Python")  → 0  (compare: first!)
                        </text>
                        <text x="100" y="570" fill="#ef4444" font-size="14" font-family="monospace">
                            text.rfind("Rust")   → -1 (not found)
                        </text>
                        <text x="80" y="595" fill="#cbd5e1" font-size="12">
                            🔄 Searches from RIGHT to LEFT | Find last occurrence
                        </text>
                        
                        <!-- .count() -->
                        <rect x="50" y="620" width="800" height="140" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="80" y="650" fill="#ec4899" font-size="20" font-weight="bold">
                            4️⃣ text.count(substring) - Count ALL occurrences
                        </text>
                        <rect x="80" y="665" width="740" height="75" fill="#0f172a" stroke="#ec4899" stroke-width="2" rx="6"/>
                        <text x="100" y="690" fill="#ec4899" font-size="14" font-family="monospace">
                            text.count("Python") → 2  (appears twice!)
                        </text>
                        <text x="100" y="715" fill="#ec4899" font-size="14" font-family="monospace">
                            text.count("is")     → 2  (2 occurrences)
                        </text>
                        <text x="100" y="730" fill="#10b981" font-size="14" font-family="monospace">
                            text.count("Java")   → 0  (never errors!)
                        </text>
                        <text x="80" y="755" fill="#cbd5e1" font-size="12">
                            📊 Returns 0 if not found | Perfect for statistics
                        </text>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>✅ BOOLEAN CHECK METHODS - Complete Visual</h4>
                    <svg viewBox="0 0 900 950" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="950" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Boolean Check Methods - All 8 Methods
                        </text>
                        
                        <!-- .startswith() -->
                        <rect x="50" y="60" width="800" height="100" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="90" fill="#10b981" font-size="18" font-weight="bold">
                            1️⃣ .startswith(prefix) - Starts with?
                        </text>
                        <text x="100" y="120" fill="#10b981" font-size="14" font-family="monospace">
                            "Hello World".startswith("Hello") → True ✅
                        </text>
                        <text x="100" y="140" fill="#ef4444" font-size="14" font-family="monospace">
                            "Hello World".startswith("World") → False ❌
                        </text>
                        
                        <!-- .endswith() -->
                        <rect x="50" y="180" width="800" height="100" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="210" fill="#3b82f6" font-size="18" font-weight="bold">
                            2️⃣ .endswith(suffix) - Ends with?
                        </text>
                        <text x="100" y="240" fill="#10b981" font-size="14" font-family="monospace">
                            "test.py".endswith(".py")    → True ✅
                        </text>
                        <text x="100" y="260" fill="#ef4444" font-size="14" font-family="monospace">
                            "test.py".endswith(".txt")   → False ❌
                        </text>
                        
                        <!-- .isalpha() -->
                        <rect x="50" y="300" width="800" height="100" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="330" fill="#f59e0b" font-size="18" font-weight="bold">
                            3️⃣ .isalpha() - All letters?
                        </text>
                        <text x="100" y="360" fill="#10b981" font-size="14" font-family="monospace">
                            "Hello".isalpha()     → True ✅
                        </text>
                        <text x="100" y="380" fill="#ef4444" font-size="14" font-family="monospace">
                            "Hello123".isalpha()  → False ❌ (has numbers!)
                        </text>
                        
                        <!-- .isdigit() -->
                        <rect x="50" y="420" width="800" height="100" fill="#1e293b" stroke="#ec4899" stroke-width="3" rx="10"/>
                        <text x="80" y="450" fill="#ec4899" font-size="18" font-weight="bold">
                            4️⃣ .isdigit() - All digits?
                        </text>
                        <text x="100" y="480" fill="#10b981" font-size="14" font-family="monospace">
                            "12345".isdigit()    → True ✅
                        </text>
                        <text x="100" y="500" fill="#ef4444" font-size="14" font-family="monospace">
                            "123abc".isdigit()   → False ❌ (has letters!)
                        </text>
                        
                        <!-- .isalnum() -->
                        <rect x="50" y="540" width="800" height="100" fill="#1e293b" stroke="#8b5cf6" stroke-width="3" rx="10"/>
                        <text x="80" y="570" fill="#8b5cf6" font-size="18" font-weight="bold">
                            5️⃣ .isalnum() - Letters OR digits? (alphanumeric)
                        </text>
                        <text x="100" y="600" fill="#10b981" font-size="14" font-family="monospace">
                            "Hello123".isalnum() → True ✅ (letters + digits OK!)
                        </text>
                        <text x="100" y="620" fill="#ef4444" font-size="14" font-family="monospace">
                            "Hello 123".isalnum()→ False ❌ (space!)
                        </text>
                        
                        <!-- .isspace() -->
                        <rect x="50" y="660" width="800" height="100" fill="#1e293b" stroke="#06b6d4" stroke-width="3" rx="10"/>
                        <text x="80" y="690" fill="#06b6d4" font-size="18" font-weight="bold">
                            6️⃣ .isspace() - All whitespace?
                        </text>
                        <text x="100" y="720" fill="#10b981" font-size="14" font-family="monospace">
                            "   ".isspace()      → True ✅ (all spaces!)
                        </text>
                        <text x="100" y="740" fill="#ef4444" font-size="14" font-family="monospace">
                            " a ".isspace()      → False ❌ (has 'a'!)
                        </text>
                        
                        <!-- .islower() -->
                        <rect x="50" y="780" width="380" height="80" fill="#1e293b" stroke="#14b8a6" stroke-width="3" rx="10"/>
                        <text x="70" y="810" fill="#14b8a6" font-size="16" font-weight="bold">
                            7️⃣ .islower()
                        </text>
                        <text x="80" y="835" fill="#10b981" font-size="13" font-family="monospace">
                            "hello".islower() → True ✅
                        </text>
                        <text x="80" y="850" fill="#ef4444" font-size="13" font-family="monospace">
                            "Hello".islower() → False ❌
                        </text>
                        
                        <!-- .isupper() -->
                        <rect x="470" y="780" width="380" height="80" fill="#1e293b" stroke="#f97316" stroke-width="3" rx="10"/>
                        <text x="490" y="810" fill="#f97316" font-size="16" font-weight="bold">
                            8️⃣ .isupper()
                        </text>
                        <text x="500" y="835" fill="#10b981" font-size="13" font-family="monospace">
                            "HELLO".isupper() → True ✅
                        </text>
                        <text x="500" y="850" fill="#ef4444" font-size="13" font-family="monospace">
                            "Hello".isupper() → False ❌
                        </text>
                        
                        <!-- Summary -->
                        <rect x="50" y="880" width="800" height="50" fill="#1e293b" stroke="#818cf8" stroke-width="2" rx="8"/>
                        <text x="450" y="910" text-anchor="middle" fill="#10b981" font-size="15" font-weight="bold">
                            💡 All return True/False | Perfect for validation!
                        </text>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>🧹 CLEANING & TRIMMING METHODS - Complete Visual</h4>
                    <svg viewBox="0 0 900 600" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="600" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Cleaning & Trimming Methods - All 3 Methods
                        </text>
                        
                        <!-- Sample Text -->
                        <rect x="50" y="60" width="800" height="70" fill="#1e293b" stroke="#818cf8" stroke-width="3" rx="10"/>
                        <text x="450" y="95" text-anchor="middle" fill="#e2e8f0" font-size="18" font-weight="bold">
                            text = "   Hello World   " (3 spaces each side)
                        </text>
                        
                        <!-- .strip() -->
                        <rect x="50" y="150" width="800" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="180" fill="#10b981" font-size="20" font-weight="bold">
                            1️⃣ text.strip() - Remove from BOTH ends
                        </text>
                        <rect x="80" y="195" width="740" height="60" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="100" y="225" fill="#10b981" font-size="16" font-family="monospace">
                            Result: "Hello World"
                        </text>
                        <text x="100" y="245" fill="#cbd5e1" font-size="13">
                            Removed: "   " (left) + "   " (right)
                        </text>
                        <text x="80" y="270" fill="#f59e0b" font-size="14" font-weight="bold">
                            ✨ MOST USED! Clean user input, remove whitespace
                        </text>
                        
                        <!-- .lstrip() -->
                        <rect x="50" y="300" width="800" height="130" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="330" fill="#3b82f6" font-size="20" font-weight="bold">
                            2️⃣ text.lstrip() - Remove from LEFT only
                        </text>
                        <rect x="80" y="345" width="740" height="60" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="100" y="375" fill="#3b82f6" font-size="16" font-family="monospace">
                            Result: "Hello World   "
                        </text>
                        <text x="100" y="395" fill="#cbd5e1" font-size="13">
                            Removed: "   " (left only) | Right spaces remain!
                        </text>
                        <text x="80" y="420" fill="#f59e0b" font-size="14" font-weight="bold">
                            ⬅️ L = Left | Remove leading whitespace
                        </text>
                        
                        <!-- .rstrip() -->
                        <rect x="50" y="450" width="800" height="130" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="480" fill="#f59e0b" font-size="20" font-weight="bold">
                            3️⃣ text.rstrip() - Remove from RIGHT only
                        </text>
                        <rect x="80" y="495" width="740" height="60" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="100" y="525" fill="#f59e0b" font-size="16" font-family="monospace">
                            Result: "   Hello World"
                        </text>
                        <text x="100" y="545" fill="#cbd5e1" font-size="13">
                            Removed: "   " (right only) | Left spaces remain!
                        </text>
                        <text x="80" y="570" fill="#f59e0b" font-size="14" font-weight="bold">
                            ➡️ R = Right | Remove trailing whitespace
                        </text>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>✂️ SPLIT & JOIN METHODS - Complete Visual</h4>
                    <svg viewBox="0 0 900 650" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="650" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            Split & Join Methods - The Dynamic Duo
                        </text>
                        
                        <!-- .split() - Default -->
                        <rect x="50" y="70" width="800" height="150" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="100" fill="#10b981" font-size="20" font-weight="bold">
                            1️⃣ .split() - Split by SPACES (default)
                        </text>
                        <text x="100" y="130" fill="#e2e8f0" font-size="14">
                            Input: "GO NORTH TO CASTLE"
                        </text>
                        <text x="100" y="155" fill="#10b981" font-size="14">
                            .split() →
                        </text>
                        <rect x="180" y="140" width="680" height="60" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="200" y="170" fill="#10b981" font-size="14" font-family="monospace">
                            ["GO", "NORTH", "TO", "CASTLE"]
                        </text>
                        <text x="200" y="190" fill="#cbd5e1" font-size="12">
                            String → List of words
                        </text>
                        
                        <!-- .split() - Custom -->
                        <rect x="50" y="240" width="800" height="150" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="270" fill="#3b82f6" font-size="20" font-weight="bold">
                            2️⃣ .split(separator) - Split by ANY character
                        </text>
                        <text x="100" y="300" fill="#e2e8f0" font-size="14">
                            Input: "Alice,25,Level5,Warrior"
                        </text>
                        <text x="100" y="325" fill="#3b82f6" font-size="14">
                            .split(",") →
                        </text>
                        <rect x="210" y="310" width="650" height="60" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="230" y="340" fill="#3b82f6" font-size="14" font-family="monospace">
                            ["Alice", "25", "Level5", "Warrior"]
                        </text>
                        <text x="230" y="360" fill="#cbd5e1" font-size="12">
                            Perfect for CSV data!
                        </text>
                        
                        <!-- .join() -->
                        <rect x="50" y="410" width="800" height="220" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="440" fill="#f59e0b" font-size="20" font-weight="bold">
                            3️⃣ separator.join(list) - JOIN list into string
                        </text>
                        <text x="100" y="470" fill="#e2e8f0" font-size="14">
                            Input: ["Hello", "World", "Python"]
                        </text>
                        
                        <text x="100" y="500" fill="#f59e0b" font-size="14">
                            " ".join(list) →
                        </text>
                        <rect x="220" y="485" width="640" height="35" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="240" y="508" fill="#f59e0b" font-size="14" font-family="monospace">
                            "Hello World Python"
                        </text>
                        
                        <text x="100" y="540" fill="#10b981" font-size="14">
                            "-".join(list) →
                        </text>
                        <rect x="220" y="525" width="640" height="35" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="240" y="548" fill="#10b981" font-size="14" font-family="monospace">
                            "Hello-World-Python"
                        </text>
                        
                        <text x="100" y="580" fill="#3b82f6" font-size="14">
                            "".join(list) →
                        </text>
                        <rect x="220" y="565" width="640" height="35" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="240" y="588" fill="#3b82f6" font-size="14" font-family="monospace">
                            "HelloWorldPython"
                        </text>
                        
                        <text x="450" y="620" text-anchor="middle" fill="#818cf8" font-size="14" font-weight="bold">
                            💡 split() and join() are OPPOSITES! Perfect pair!
                        </text>
                    </svg>
                </div>

                <div class="visual-container">
                    <h4>🎨 REPLACE METHOD - Complete Visual</h4>
                    <svg viewBox="0 0 900 550" style="max-width: 100%; height: auto;">
                        <rect x="0" y="0" width="900" height="550" fill="#0f172a"/>
                        
                        <text x="450" y="35" text-anchor="middle" fill="#818cf8" font-size="26" font-weight="bold">
                            .replace() Method - Text Substitution
                        </text>
                        
                        <!-- Basic Replace -->
                        <rect x="50" y="70" width="800" height="130" fill="#1e293b" stroke="#10b981" stroke-width="3" rx="10"/>
                        <text x="80" y="100" fill="#10b981" font-size="20" font-weight="bold">
                            1️⃣ text.replace(old, new) - Replace ALL occurrences
                        </text>
                        <text x="100" y="130" fill="#e2e8f0" font-size="14">
                            "Hello World".replace("World", "Python")
                        </text>
                        <rect x="100" y="145" width="700" height="40" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="6"/>
                        <text x="120" y="172" fill="#10b981" font-size="16" font-family="monospace">
                            Result: "Hello Python"
                        </text>
                        
                        <!-- Replace Multiple -->
                        <rect x="50" y="220" width="800" height="150" fill="#1e293b" stroke="#3b82f6" stroke-width="3" rx="10"/>
                        <text x="80" y="250" fill="#3b82f6" font-size="20" font-weight="bold">
                            2️⃣ Replace Multiple - Chaining replaces
                        </text>
                        <text x="100" y="280" fill="#e2e8f0" font-size="14">
                            "I love cats and cats love me".replace("cats", "dogs")
                        </text>
                        <rect x="100" y="295" width="700" height="60" fill="#0f172a" stroke="#3b82f6" stroke-width="2" rx="6"/>
                        <text x="120" y="322" fill="#3b82f6" font-size="16" font-family="monospace">
                            Result: "I love dogs and dogs love me"
                        </text>
                        <text x="120" y="345" fill="#f59e0b" font-size="13">
                            Replaces BOTH occurrences!
                        </text>
                        
                        <!-- Limited Replace -->
                        <rect x="50" y="390" width="800" height="140" fill="#1e293b" stroke="#f59e0b" stroke-width="3" rx="10"/>
                        <text x="80" y="420" fill="#f59e0b" font-size="20" font-weight="bold">
                            3️⃣ text.replace(old, new, count) - Limit replacements
                        </text>
                        <text x="100" y="450" fill="#e2e8f0" font-size="14">
                            "one one one".replace("one", "two", 2)
                        </text>
                        <rect x="100" y="465" width="700" height="50" fill="#0f172a" stroke="#f59e0b" stroke-width="2" rx="6"/>
                        <text x="120" y="495" fill="#f59e0b" font-size="16" font-family="monospace">
                            Result: "two two one"
                        </text>
                        <text x="120" y="512" fill="#cbd5e1" font-size="12">
                            Only first 2 replaced! Last "one" stays!
                        </text>
                    </svg>
                </div>

                <div class="info-box">
                    <div class="box-icon">📚</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">Quick Reference Summary</h4>
                        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                            <tr style="background: #1e293b;">
                                <th style="padding: 10px; text-align: left; border: 1px solid #334155;">Method</th>
                                <th style="padding: 10px; text-align: left; border: 1px solid #334155;">Purpose</th>
                                <th style="padding: 10px; text-align: left; border: 1px solid #334155;">Example</th>
                            </tr>
                            <tr>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>.upper()</code></td>
                                <td style="padding: 8px; border: 1px solid #334155;">UPPERCASE</td>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>"hi".upper() → "HI"</code></td>
                            </tr>
                            <tr style="background: #1e293b;">
                                <td style="padding: 8px; border: 1px solid #334155;"><code>.lower()</code></td>
                                <td style="padding: 8px; border: 1px solid #334155;">lowercase</td>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>"HI".lower() → "hi"</code></td>
                            </tr>
                            <tr>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>.strip()</code></td>
                                <td style="padding: 8px; border: 1px solid #334155;">Remove spaces</td>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>" hi ".strip() → "hi"</code></td>
                            </tr>
                            <tr style="background: #1e293b;">
                                <td style="padding: 8px; border: 1px solid #334155;"><code>.split()</code></td>
                                <td style="padding: 8px; border: 1px solid #334155;">String → List</td>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>"a b".split() → ["a","b"]</code></td>
                            </tr>
                            <tr>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>.join()</code></td>
                                <td style="padding: 8px; border: 1px solid #334155;">List → String</td>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>" ".join(["a","b"]) → "a b"</code></td>
                            </tr>
                            <tr style="background: #1e293b;">
                                <td style="padding: 8px; border: 1px solid #334155;"><code>.replace()</code></td>
                                <td style="padding: 8px; border: 1px solid #334155;">Swap text</td>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>"cat".replace("c","b") → "bat"</code></td>
                            </tr>
                            <tr>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>.find()</code></td>
                                <td style="padding: 8px; border: 1px solid #334155;">Search (safe)</td>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>"hi".find("i") → 1</code></td>
                            </tr>
                            <tr style="background: #1e293b;">
                                <td style="padding: 8px; border: 1px solid #334155;"><code>.count()</code></td>
                                <td style="padding: 8px; border: 1px solid #334155;">Count matches</td>
                                <td style="padding: 8px; border: 1px solid #334155;"><code>"aaa".count("a") → 3</code></td>
                            </tr>
                        </table>
                    </div>
                </div>
            `
        },

        {
            id: "string-formatting",
            title: "✨ String Formatting - Make Text Beautiful",
            content: `
                <h3>🎨 String Formatting - The Modern Way</h3>
                
                <p style="font-size: 18px; line-height: 1.9; font-weight: 500;">
                    String formatting lets you insert variables into text beautifully. 
                    Sarah uses f-strings to create dynamic game messages!
                </p>

                <div class="beginner-tip">
                    <div class="beginner-tip-header">
                        <div class="beginner-tip-icon">📝</div>
                        <h4 class="beginner-tip-title">f-Strings - The BEST Way to Format!</h4>
                    </div>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary);">
                        f-strings (formatted string literals) are Python's modern way to format text:
                    </p>
                    <pre style="background: #000; color: #0f0; padding: 15px; border-radius: 8px; margin: 10px 0; font-size: 14px;">
# The old way (don't do this!)
name = "Sarah"
age = 16
message = "My name is " + name + " and I'm " + str(age)

# The NEW way - f-strings! (Do this!)
message = f"My name is {name} and I'm {age}"</pre>
                    <p style="font-size: 17px; line-height: 1.9; color: var(--text-primary); margin-top: 10px;">
                        <strong>f-strings are:</strong> Faster, easier to read, and more powerful! 🚀
                    </p>
                </div>

                <div class="step-guide">
                    <h4 style="color: var(--success); margin-bottom: 25px; font-size: 20px;">
                        🎯 f-String Patterns - Copy & Use!
                    </h4>
                    
                    <div class="step-item">
                        <div class="step-number">1</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Basic f-String Usage</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Put 'f' before the quote, use {variable} inside!
name = "Sarah"
age = 16

# Simple insertion
message = f"Hello, {name}!"
print(message)  # "Hello, Sarah!"

# Multiple variables
info = f"{name} is {age} years old"
print(info)  # "Sarah is 16 years old"

# Expressions work too!
print(f"Next year, {name} will be {age + 1}")
# "Next year, Sarah will be 17"

# Sarah's game use:
player = "Sarah"
location = "Dark Forest"
health = 100
print(f"{player} is in {location} with {health} HP")</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">2</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">f-Strings with Method Calls</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
name = "sarah"

# Call methods inside f-string!
print(f"Hello, {name.upper()}!")  # "Hello, SARAH!"
print(f"Hello, {name.title()}!")  # "Hello, Sarah!"

# Multiple methods
text = "  python  "
print(f"Language: {text.strip().upper()}")  # "Language: PYTHON"

# Sarah's use: Format player names
player = "sarah_the_brave"
display = f"Player: {player.replace('_', ' ').title()}"
print(display)  # "Player: Sarah The Brave"</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">3</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">f-Strings with Math</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Do calculations inside f-strings!
health = 100
damage = 25

print(f"Health: {health - damage}/100")  # "Health: 75/100"

# Complex expressions
level = 5
exp_needed = 100
exp_current = 75
percent = (exp_current / exp_needed) * 100

print(f"Level {level}: {exp_current}/{exp_needed} ({percent}%)")
# "Level 5: 75/100 (75.0%)"

# Sarah's use: Game stats
score = 9876
print(f"High Score: {score:,}")  # "High Score: 9,876" (comma!)</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">4</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Multi-line f-Strings</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Use triple quotes for multiple lines!
player = "Sarah"
health = 95
mana = 50
gold = 234

stats = f"""
╔════════════════════╗
║   PLAYER STATS     ║
╠════════════════════╣
║ Name: {player:12} ║
║ Health: {health}/100   ║
║ Mana: {mana}/100     ║
║ Gold: {gold} coins   ║
╚════════════════════╝
"""
print(stats)

# Sarah's game screens use this pattern!</pre>
                        </div>
                    </div>
                    
                    <div class="step-item">
                        <div class="step-number">5</div>
                        <div class="step-content">
                            <h5 style="font-size: 18px;">Number Formatting</h5>
                            <pre style="background: #000; color: #0f0; padding: 18px; border-radius: 8px; font-size: 14px;">
# Format numbers with precision
price = 19.99
dollar = "$"
print(f"Price: {dollar}{price}")  # "Price: $19.99"

# Limit decimal places (use :.2f for 2 decimals)
pi = 3.14159265
print(f"Pi: {pi:.2f}")  # "Pi: 3.14"

# Add commas to large numbers
score = 1234567
print(f"Score: {score:,}")  # "Score: 1,234,567"

# Combine them
sales = 12345.6789
formatted_sales = f"{sales:,.2f}"
print(f"Sales: {dollar}{formatted_sales}")  # "Sales: $12,345.68"</pre>
                        </div>
                    </div>
                </div>

                <div class="info-box">
                    <div class="box-icon">💡</div>
                    <div class="box-content">
                        <h4 style="font-size: 20px;">Old vs New Formatting - Evolution</h4>
                        <pre style="background: #000; color: #0f0; padding: 15px; border-radius: 8px; font-size: 14px;">
name = "Sarah"
age = 16

# ❌ OLDEST: String concatenation (avoid!)
msg1 = "I'm " + name + ", age " + str(age)

# ⚠️ OLD: % formatting (legacy code)
msg2 = "I'm %s, age %d" % (name, age)

# ✅ NEW: f-strings (USE THIS!)
msg3 = f"I'm {name}, age {age}"

# All produce: "I'm Sarah, age 16"
# But f-strings are fastest and cleanest! ⚡</pre>
                    </div>
                </div>
            `,
            interactiveExample: {
                code: `# STRING FORMATTING - F-STRINGS MASTERY!

print("=" * 80)
print("✨ F-STRING FORMATTING - MAKE TEXT BEAUTIFUL")
print("=" * 80)
print()

# Sarah's game data
player_name = "Sarah"
player_level = 5
player_health = 87
player_max_health = 100
player_mana = 45
player_max_mana = 50
player_gold = 1234
player_exp = 750
player_exp_needed = 1000

# BASIC F-STRINGS
print("🎯 BASIC F-STRINGS:")
print("-" * 80)
print(f"Welcome, {player_name}!")
print(f"You are level {player_level}")
print(f"Health: {player_health}/{player_max_health}")
print()

# F-STRINGS WITH EXPRESSIONS
print("🧮 F-STRINGS WITH MATH:")
print("-" * 80)
health_percent = (player_health / player_max_health) * 100
print(f"Health: {health_percent:.1f}%")

exp_percent = (player_exp / player_exp_needed) * 100
print(f"Experience: {player_exp}/{player_exp_needed} ({exp_percent:.0f}%)")
print()

# F-STRINGS WITH METHODS
print("🛠️ F-STRINGS WITH METHODS:")
print("-" * 80)
player_title = "sarah_the_brave"
print(f"Title: {player_title.replace('_', ' ').title()}")
print()

# ADVANCED NUMBER FORMATTING
print("💰 NUMBER FORMATTING:")
print("-" * 80)
print(f"Gold: {player_gold:,} coins")  # Add commas
price = 99.99
dollar = "$"
print(f"Sword price: {dollar}{price:.2f}")  # 2 decimals
print()

# MULTI-LINE F-STRING - Game UI
print("📊 COMPLETE GAME UI:")
print("-" * 80)

# Create progress bars
health_filled = int(player_health / 10)
health_empty = int((player_max_health - player_health) / 10)
health_bar = '█' * health_filled + '░' * health_empty

mana_filled = int(player_mana / 5)
mana_empty = int((player_max_mana - player_mana) / 5)
mana_bar = '█' * mana_filled + '░' * mana_empty

exp_percent = player_exp * 100 // player_exp_needed

ui = f"""
╔══════════════════════════════════════╗
║         PLAYER STATUS                ║
╠══════════════════════════════════════╣
║ Name: {player_name:<30} ║
║ Level: {player_level:<29} ║
║                                      ║
║ Health: [{player_health:3}/{player_max_health}] {health_bar}  ║
║ Mana:   [{player_mana:3}/{player_max_mana}]  {mana_bar}  ║
║                                      ║
║ Gold: {player_gold:,} coins               ║
║ EXP: {player_exp}/{player_exp_needed} ({exp_percent}%)          ║
╚══════════════════════════════════════╝
"""
print(ui)

# DYNAMIC MESSAGES
print("💬 DYNAMIC GAME MESSAGES:")
print("-" * 80)

# Battle message
enemy = "Dragon"
damage = 25
print(f"{player_name} attacks {enemy} for {damage} damage!")

# Level up message
new_level = player_level + 1
print(f"🎉 LEVEL UP! You are now level {new_level}!")

# Item found
item = "Magic Sword"
value = 500
print(f"You found: {item} (Worth {value:,} gold)")
print()

# LOCATION DESCRIPTION
location = "Dark Forest"
temperature = 15.5
time_of_day = "Night"

description = f"""
📍 Current Location: {location}
🌡️  Temperature: {temperature:.1f}°C
🌙 Time: {time_of_day}

You stand in the {location.lower()}.
The air is cold at {temperature:.0f} degrees.
"""
print(description)

print("=" * 80)
print("✨ f-strings make your game text BEAUTIFUL!")
print("=" * 80)`,
                explanation: `✨ <strong>F-String Formatting Mastered!</strong><br><br>

<strong>Key Patterns:</strong><br>
• Basic: <code>f"{variable}"</code><br>
• Methods: <code>f"{text.upper()}"</code><br>
• Math: <code>f"{value * 2}"</code><br>
• Decimals: <code>f"{num:.2f}"</code> (2 decimal places)<br>
• Commas: <code>f"{num:,}"</code> (add commas)<br>
• Multi-line: <code>f"""..."""</code><br><br>

<strong>Sarah's Formatting Rule:</strong><br>
"ALWAYS use f-strings - they're the fastest and clearest!" ⚡`
            }
        }

    ],

    practiceExercises: [
        {
            id: "ex1",
            difficulty: "Easy",
            title: "Exercise 1: String Basics",
            description: "Practice creating and displaying strings",
            instructions: `
                <p style="font-size: 16px;">
                    Create variables for your favorite game character's name, level, and catchphrase.
                    Display them nicely!
                </p>
            `,
            starterCode: `# String Basics Practice

character_name = ""
character_level = 0
catchphrase = ""

# Display the character info
`,
            solution: `# String Basics - SOLUTION

character_name = "Shadow Knight"
character_level = 42
catchphrase = "Justice prevails!"

print("=" * 50)
print("CHARACTER PROFILE")
print("=" * 50)
print(f"Name: {character_name}")
print(f"Level: {character_level}")
print(f"Catchphrase: '{catchphrase}'")
print("=" * 50)`,
            explanation: "Great! You created and displayed strings with f-string formatting! 🎮"
        },

        {
            id: "ex2",
            difficulty: "Easy",
            title: "Exercise 2: String Indexing",
            description: "Access specific characters",
            starterCode: `word = "ADVENTURE"

# Get first character
# Get last character
# Get middle character
# Print them
`,
            solution: `word = "ADVENTURE"

first = word[0]    # "A"
last = word[-1]    # "E"
middle = word[len(word)//2]  # "N" (index 4)

print(f"Word: {word}")
print(f"First: {first}")
print(f"Last: {last}")
print(f"Middle: {middle}")`,
            explanation: "Perfect! You mastered character access with indexing! 📍"
        },

        {
            id: "ex3",
            difficulty: "Easy",
            title: "Exercise 3: String Slicing",
            description: "Extract substrings",
            starterCode: `command = "GO NORTH TO CASTLE"

# Extract first word
# Extract last word
# Extract middle section
`,
            solution: `command = "GO NORTH TO CASTLE"

first_word = command[:2]  # "GO"
last_word = command[-6:]  # "CASTLE"
middle = command[3:8]     # "NORTH"

print(f"Command: {command}")
print(f"Action: {first_word}")
print(f"Direction: {middle}")
print(f"Destination: {last_word}")`,
            explanation: "Excellent! Slicing is your secret weapon! ✂️"
        },

        {
            id: "ex4",
            difficulty: "Medium",
            title: "Exercise 4: Case Conversion",
            description: "Practice .upper(), .lower(), .title()",
            starterCode: `text = "welcome to python quest"

# Convert to uppercase
# Convert to title case
# Convert to lowercase
# Print all versions
`,
            solution: `text = "welcome to python quest"

uppercase = text.upper()      # "WELCOME TO PYTHON QUEST"
titlecase = text.title()      # "Welcome To Python Quest"
lowercase = text.lower()      # "welcome to python quest"

print("Original:", text)
print("Uppercase:", uppercase)
print("Titlecase:", titlecase)
print("Lowercase:", lowercase)`,
            explanation: "Perfect! You mastered case conversion methods! 🔤"
        },

        {
            id: "ex5",
            difficulty: "Medium",
            title: "Exercise 5: String Cleaning",
            description: "Remove extra spaces",
            starterCode: `messy_input = "   go north   "

# Clean the input
# Convert to uppercase
# Display result
`,
            solution: `messy_input = "   go north   "

clean = messy_input.strip()       # Remove spaces
uppercase = clean.upper()         # Convert to uppercase

print(f"Original: '{messy_input}'")
print(f"Cleaned: '{clean}'")
print(f"Final: '{uppercase}'")`,
            explanation: "Great! .strip() is essential for cleaning user input! 🧹"
        },

        {
            id: "ex6",
            difficulty: "Medium",
            title: "Exercise 6: String Searching",
            description: "Find substrings",
            starterCode: `text = "The brave knight fought the dragon"

# Find position of "knight"
# Find position of "dragon"
# Count how many times "the" appears
`,
            solution: `text = "The brave knight fought the dragon"

knight_pos = text.find("knight")  # 10
dragon_pos = text.find("dragon")  # 28
the_count = text.lower().count("the")  # 2 (case-insensitive)

print(f"Text: {text}")
print(f"'knight' at position: {knight_pos}")
print(f"'dragon' at position: {dragon_pos}")
print(f"'the' appears {the_count} times")`,
            explanation: "Excellent! .find() and .count() are powerful tools! 🔍"
        },

        {
            id: "ex7",
            difficulty: "Medium",
            title: "Exercise 7: String Splitting",
            description: "Split commands into parts",
            starterCode: `command = "USE SWORD ON DRAGON"

# Split into words
# Extract action, item, target
# Display them
`,
            solution: `command = "USE SWORD ON DRAGON"

words = command.split()  # ["USE", "SWORD", "ON", "DRAGON"]
action = words[0]        # "USE"
item = words[1]          # "SWORD"
target = words[3]        # "DRAGON"

print(f"Command: {command}")
print(f"Action: {action}")
print(f"Item: {item}")
print(f"Target: {target}")`,
            explanation: "Perfect! .split() is crucial for parsing commands! ✂️"
        },

        {
            id: "ex8",
            difficulty: "Medium",
            title: "Exercise 8: String Replacement",
            description: "Replace parts of strings",
            starterCode: `template = "PLAYER defeated ENEMY and gained REWARD!"

# Replace PLAYER with actual name
# Replace ENEMY with "Dragon"
# Replace REWARD with "1000 gold"
`,
            solution: `template = "PLAYER defeated ENEMY and gained REWARD!"

message = template.replace("PLAYER", "Sarah")
message = message.replace("ENEMY", "Dragon")
message = message.replace("REWARD", "1000 gold")

print(message)
# "Sarah defeated Dragon and gained 1000 gold!"`,
            explanation: "Great! .replace() is perfect for templates! 🎨"
        },

        {
            id: "ex9",
            difficulty: "Medium",
            title: "Exercise 9: String Validation",
            description: "Check string properties",
            starterCode: `user_level = "25"
user_name = "Player123"

# Check if level is all digits
# Check if name is alphanumeric
# Display results
`,
            solution: `user_level = "25"
user_name = "Player123"

level_valid = user_level.isdigit()
name_valid = user_name.isalnum()

print(f"Level '{user_level}' is valid: {level_valid}")
print(f"Name '{user_name}' is valid: {name_valid}")

if level_valid:
    level = int(user_level)
    print(f"Converted level: {level}")`,
            explanation: "Excellent! Boolean methods help validate input! ✅"
        },

        {
            id: "ex10",
            difficulty: "Hard",
            title: "Exercise 10: Command Parser",
            description: "Build a complete command parser",
            starterCode: `def parse_command(cmd):
    # Clean the input
    # Split into words
    # Extract action and target
    # Return dictionary
    pass

# Test it
commands = ["  go north  ", "USE SWORD", "LOOK AROUND"]
`,
            solution: `def parse_command(cmd):
    # Clean and uppercase
    clean_cmd = cmd.strip().upper()
    
    # Split into words
    words = clean_cmd.split()
    
    if len(words) == 0:
        return None
    
    # Extract components
    action = words[0]
    target = words[-1] if len(words) > 1 else None
    
    return {
        "action": action,
        "target": target,
        "full": clean_cmd
    }

# Test it
commands = ["  go north  ", "USE SWORD", "LOOK AROUND"]
for cmd in commands:
    result = parse_command(cmd)
    print(f"Input: '{cmd}'")
    print(f"Parsed: {result}")
    print()`,
            explanation: "AMAZING! You built a real command parser! 🎮"
        },

        {
            id: "ex11",
            difficulty: "Hard",
            title: "Exercise 11: Text Adventure Engine",
            description: "Create a complete text game scene",
            starterCode: `# Build a complete game scene with:
# - Player stats
# - Location description
# - Available actions
# - User input processing

player_name = "Sarah"
location = "Dark Forest"
health = 85
max_health = 100
`,
            solution: `player_name = "Sarah"
location = "Dark Forest"
health = 85
max_health = 100
health_bar = "█" * (health//10) + "░" * ((max_health-health)//10)

scene = f"""
╔════════════════════════════════════════╗
║          THE PYTHON QUEST              ║
╠════════════════════════════════════════╣
║ Player: {player_name:32} ║
║ Location: {location:30} ║
║ Health: [{health}/{max_health}] {health_bar}        ║
╚════════════════════════════════════════╝

You stand in the {location.lower()}.
The trees tower above you, blocking out most light.
You hear strange sounds in the distance.

What do you do?
[1] Go North
[2] Go South  
[3] Search Area
"""

print(scene)

# Get input
choice = input("> ").strip().upper()

if choice == "1" or "NORTH" in choice:
    print(f"{player_name} heads north into the darkness...")
elif choice == "2" or "SOUTH" in choice:
    print(f"{player_name} carefully moves south...")
elif choice == "3" or "SEARCH" in choice:
    print(f"{player_name} searches the area...")
else:
    print("Invalid command! Try again.")`,
            explanation: "INCREDIBLE! You built a complete game scene! 🌟"
        },

        {
            id: "ex12",
            difficulty: "Easy",
            title: "Exercise 12: String Reversal",
            description: "Reverse strings in different ways",
            starterCode: `word = "PYTHON"

# Method 1: Use slicing
# Method 2: Use reversed() and join()
`,
            solution: `word = "PYTHON"

# Method 1: Slicing (easiest!)
reversed1 = word[::-1]  # "NOHTYP"

# Method 2: reversed() + join()
reversed2 = "".join(reversed(word))  # "NOHTYP"

print(f"Original: {word}")
print(f"Reversed (slice): {reversed1}")
print(f"Reversed (join): {reversed2}")`,
            explanation: "Perfect! [::-1] is the Python way to reverse! 🔄"
        },

        {
            id: "ex13",
            difficulty: "Medium",
            title: "Exercise 13: Palindrome Checker",
            description: "Check if word reads same forwards/backwards",
            starterCode: `word = "racecar"

# Convert to lowercase
# Check if same as reversed
# Print result
`,
            solution: `word = "racecar"

clean_word = word.lower()
reversed_word = clean_word[::-1]
is_palindrome = clean_word == reversed_word

print(f"Word: {word}")
print(f"Reversed: {reversed_word}")
print(f"Is palindrome: {is_palindrome}")

# One-liner version:
is_palindrome = word.lower() == word.lower()[::-1]`,
            explanation: "Excellent! Palindrome checking uses reversal! 🔄"
        },

        {
            id: "ex14",
            difficulty: "Medium",
            title: "Exercise 14: Word Counter",
            description: "Count words and characters",
            starterCode: `text = "The brave knight defeated the dragon"

# Count total characters
# Count characters without spaces
# Count words
# Count specific word
`,
            solution: `text = "The brave knight defeated the dragon"

total_chars = len(text)
chars_no_space = len(text.replace(" ", ""))
word_count = len(text.split())
the_count = text.lower().count("the")

print(f"Text: {text}")
print(f"Total characters: {total_chars}")
print(f"Characters (no spaces): {chars_no_space}")
print(f"Word count: {word_count}")
print(f"'the' appears: {the_count} times")`,
            explanation: "Great! You built a word counter! 📊"
        },

        {
            id: "ex15",
            difficulty: "Hard",
            title: "Exercise 15: Caesar Cipher",
            description: "Encode/decode messages",
            starterCode: `def caesar_cipher(text, shift):
    # Shift each letter by 'shift' positions
    # A -> D with shift=3
    pass

message = "HELLO"
shift = 3
`,
            solution: `def caesar_cipher(text, shift):
    result = ""
    for char in text:
        if char.isalpha():
            # Shift letter
            start = ord('A') if char.isupper() else ord('a')
            shifted = chr((ord(char) - start + shift) % 26 + start)
            result += shifted
        else:
            result += char
    return result

message = "HELLO"
shift = 3

encoded = caesar_cipher(message, shift)
decoded = caesar_cipher(encoded, -shift)

print(f"Original: {message}")
print(f"Encoded: {encoded}")  # "KHOOR"
print(f"Decoded: {decoded}")  # "HELLO"`,
            explanation: "AMAZING! You built a Caesar cipher! 🔐"
        },

        {
            id: "ex16",
            difficulty: "Hard",
            title: "Exercise 16: Acronym Generator",
            description: "Create acronyms from phrases",
            starterCode: `phrase = "Beginner's All-purpose Symbolic Instruction Code"

# Take first letter of each word
# Make uppercase
# Join together
`,
            solution: `phrase = "Beginner's All-purpose Symbolic Instruction Code"

# Split into words and get first letter
words = phrase.split()
acronym = "".join(word[0].upper() for word in words)

print(f"Phrase: {phrase}")
print(f"Acronym: {acronym}")  # "BASIC"

# Function version:
def make_acronym(text):
    return "".join(w[0].upper() for w in text.split())

print(make_acronym("World Health Organization"))  # "WHO"
print(make_acronym("Light Amplification by Stimulated Emission"))  # "LABSE"`,
            explanation: "Perfect! Acronym generator completed! 🎯"
        },

        {
            id: "ex17",
            difficulty: "Medium",
            title: "Exercise 17: Name Formatter",
            description: "Format names properly",
            starterCode: `raw_names = [
    "SARAH JOHNSON",
    "bob smith",
    "JoHn DoE"
]

# Convert each to proper Title Case
`,
            solution: `raw_names = [
    "SARAH JOHNSON",
    "bob smith",
    "JoHn DoE"
]

formatted_names = []
for name in raw_names:
    formatted = name.title()
    formatted_names.append(formatted)

print("Original → Formatted")
print("-" * 40)
for raw, formatted in zip(raw_names, formatted_names):
    print(f"{raw:20} → {formatted}")

# One-liner version:
formatted = [name.title() for name in raw_names]`,
            explanation: "Excellent! .title() makes names look professional! ✨"
        },

        {
            id: "ex18",
            difficulty: "Hard",
            title: "Exercise 18: Template Engine",
            description: "Build a simple template system",
            starterCode: `template = "Welcome {{name}}! You have {{messages}} new messages."

# Replace {{name}} and {{messages}} with actual values
name = "Sarah"
messages = 5
`,
            solution: `template = "Welcome {{name}}! You have {{messages}} new messages."

def fill_template(template, **kwargs):
    result = template
    for key, value in kwargs.items():
        placeholder = "{{" + key + "}}"
        result = result.replace(placeholder, str(value))
    return result

# Use it
message = fill_template(
    template,
    name="Sarah",
    messages=5
)
print(message)
# "Welcome Sarah! You have 5 new messages."

# More examples:
template2 = "{{player}} scored {{points}} points in {{game}}!"
print(fill_template(template2, player="Sarah", points=150, game="Python Quest"))`,
            explanation: "INCREDIBLE! You built a template engine! 🏗️"
        },

        {
            id: "ex19",
            difficulty: "Hard",
            title: "Exercise 19: Data Validator",
            description: "Validate different types of input",
            starterCode: `def validate_username(username):
    # Must be 3-15 characters
    # Must be alphanumeric
    # Must start with letter
    pass

def validate_password(password):
    # Must be at least 8 characters
    # Must have uppercase and lowercase
    # Must have number
    pass
`,
            solution: `def validate_username(username):
    if len(username) < 3 or len(username) > 15:
        return False, "Must be 3-15 characters"
    if not username.isalnum():
        return False, "Must be alphanumeric"
    if not username[0].isalpha():
        return False, "Must start with letter"
    return True, "Valid!"

def validate_password(password):
    if len(password) < 8:
        return False, "Must be at least 8 characters"
    if not any(c.isupper() for c in password):
        return False, "Must have uppercase letter"
    if not any(c.islower() for c in password):
        return False, "Must have lowercase letter"
    if not any(c.isdigit() for c in password):
        return False, "Must have number"
    return True, "Valid!"

# Test
usernames = ["Sarah123", "ab", "123user", "Sarah_123"]
for username in usernames:
    valid, msg = validate_username(username)
    print(f"{username:15} → {msg}")

print()

passwords = ["pass", "Password", "password123", "Pass123"]
for password in passwords:
    valid, msg = validate_password(password)
    print(f"{password:15} → {msg}")`,
            explanation: "OUTSTANDING! You built a complete validator! ✅"
        },

        {
            id: "ex20",
            difficulty: "Hard",
            title: "Exercise 20: Text Adventure Game",
            description: "Build a complete mini text adventure!",
            starterCode: `# Build a complete mini text adventure game!
# Include:
# - Player stats
# - Multiple rooms
# - Item inventory
# - Combat system
# - Win/lose conditions
`,
            solution: `# COMPLETE TEXT ADVENTURE GAME!

class Game:
    def __init__(self):
        self.player_name = ""
        self.health = 100
        self.inventory = []
        self.location = "forest"
        self.game_over = False
        
    def start(self):
        print("=" * 60)
        print("🎮 PYTHON QUEST - THE ADVENTURE BEGINS!")
        print("=" * 60)
        self.player_name = input("Enter your name: ").strip().title()
        print(f"\\nWelcome, {self.player_name}!\\n")
        self.show_intro()
        self.game_loop()
        
    def show_intro(self):
        intro = f"""
You find yourself in a dark forest.
The path splits in three directions.
Your quest: Find the Golden Python and return home!

Health: {self.health}/100
Inventory: {', '.join(self.inventory) if self.inventory else 'Empty'}
"""
        print(intro)
        
    def game_loop(self):
        while not self.game_over:
            print("\\nWhat do you do?")
            print("[1] Go North  [2] Go East  [3] Go West  [4] Inventory  [5] Quit")
            
            choice = input("> ").strip()
            
            if choice == "1" or "north" in choice.lower():
                self.go_north()
            elif choice == "2" or "east" in choice.lower():
                self.go_east()
            elif choice == "3" or "west" in choice.lower():
                self.go_west()
            elif choice == "4" or "inv" in choice.lower():
                self.show_inventory()
            elif choice == "5" or "quit" in choice.lower():
                print(f"\\nThanks for playing, {self.player_name}!")
                self.game_over = True
            else:
                print("Invalid command!")
                
    def go_north(self):
        print("\\nYou head north and encounter a DRAGON!")
        print("[1] Fight  [2] Run")
        choice = input("> ").strip()
        
        if "fight" in choice.lower() or choice == "1":
            if "sword" in self.inventory:
                print("You use your sword to defeat the dragon!")
                print("You found the Golden Python! YOU WIN! 🏆")
                self.game_over = True
            else:
                print("You have no weapon! The dragon defeats you!")
                self.health = 0
                print("GAME OVER! 💀")
                self.game_over = True
        else:
            print("You escape safely back to the forest.")
            
    def go_east(self):
        print("\\nYou find a treasure chest!")
        if "sword" not in self.inventory:
            self.inventory.append("sword")
            print("You obtained: SWORD! ⚔️")
        else:
            print("The chest is empty.")
            
    def go_west(self):
        print("\\nYou fall into a trap! -20 health!")
        self.health -= 20
        if self.health <= 0:
            print("You died! GAME OVER! 💀")
            self.game_over = True
        else:
            print(f"Health: {self.health}/100")
            
    def show_inventory(self):
        print("\\n=== INVENTORY ===")
        if self.inventory:
            for item in self.inventory:
                print(f"  - {item}")
        else:
            print("  Empty")

# Run the game!
game = Game()
game.start()`,
            explanation: `🎉 <strong>ULTIMATE ACHIEVEMENT UNLOCKED!</strong><br><br>

You built a COMPLETE text adventure game with:<br>
• Player stats and inventory<br>
• Multiple locations<br>
• Combat system<br>
• Win/lose conditions<br>
• Full command parser<br><br>

<strong>This is REAL game development!</strong><br>
You're now a string master! 🌟`
        }
    ],

    summary: `
        <h3>🎉 String Mastery Achieved!</h3>
        
        <div class="info-box">
            <div class="box-icon">🏆</div>
            <div class="box-content">
                <h4 style="font-size: 20px;">What You've Mastered</h4>
                <ul style="font-size: 15px; line-height: 1.7; margin-left: 20px;">
                    <li>✅ String creation and quotes</li>
                    <li>✅ Memory management and immutability</li>
                    <li>✅ Indexing and slicing</li>
                    <li>✅ All essential string methods</li>
                    <li>✅ f-string formatting</li>
                    <li>✅ Real-world text processing</li>
                    <li>✅ Built actual game systems!</li>
                </ul>
                <p style="font-size: 17px; line-height: 1.8; margin-top: 15px; font-weight: bold; color: var(--success);">
                    Sarah says: "You're ready to build amazing text-based applications!" 🎮
                </p>
            </div>
        </div>
    `
};

console.log("✅ ULTIMATE Strings module loaded - Most comprehensive guide ever created!");